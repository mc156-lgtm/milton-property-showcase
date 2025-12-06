import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { canvaRouter } from "./routers/canva";

import { TRPCError } from "@trpc/server";
import * as db from "./db";
import { invokeLLM } from "./_core/llm";
import { AGENT_BRANDING } from "../shared/agent-branding";
import { syncFeaturedProperties, syncPropertiesBySearch } from "./idx-sync";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  canva: canvaRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // IDX Broker sync router
  idx: router({
    syncFeatured: adminProcedure
      .mutation(async () => {
        const result = await syncFeaturedProperties();
        return result;
      }),

    syncBySearch: adminProcedure
      .input(z.object({
        city: z.string().optional(),
        minPrice: z.number().optional(),
        maxPrice: z.number().optional(),
        bedrooms: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const result = await syncPropertiesBySearch(input);
        return result;
      }),

    testConnection: adminProcedure
      .query(async () => {
        const { getIDXClient } = await import("./idx-broker");
        const client = getIDXClient();
        if (!client) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'IDX Broker API key not configured' });
        }
        try {
          await client.getApprovedMLS();
          return { success: true, message: 'IDX Broker connection successful' };
        } catch (error: any) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: `IDX Broker connection failed: ${error.message}` });
        }
      }),

    // Fetch properties for preview/selection (doesn't import)
    fetchProperties: adminProcedure
      .input(z.object({
        type: z.enum(['all', 'featured', 'sold_pending']),
      }))
      .query(async ({ input }) => {
        const { getIDXClient } = await import("./idx-broker");
        const { checkDuplicates } = await import("./idx-sync");
        
        const client = getIDXClient();
        if (!client) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'IDX Broker API key not configured' });
        }

        try {
          let response;
          if (input.type === 'all') {
            // Use search with no filters to get all active listings
            response = await client.searchProperties({});
          } else if (input.type === 'featured') {
            response = await client.getFeaturedProperties();
          } else {
            response = await client.getSoldPendingProperties();
          }

          // Handle object response format
          let properties: any[] = [];
          if (Array.isArray(response)) {
            properties = response;
          } else if (response && typeof response === 'object') {
            // IDX Broker returns { data: { propertyId: {...}, ... } }
            if (response.data && typeof response.data === 'object') {
              // Convert object of properties to array and flatten nested structure
              properties = Object.entries(response.data).map(([id, prop]: [string, any]) => {
                // Flatten the 'advanced' nested object if it exists
                const flattened = { ...prop };
                if (prop.advanced && typeof prop.advanced === 'object') {
                  Object.assign(flattened, prop.advanced);
                }
                return {
                  ...flattened,
                  idxID: id,
                  // Ensure we have the key fields
                  listingID: prop.listingID || id,
                  mlsNum: prop.mlsNum || prop.listingID || id,
                };
              });
            } else {
              // Fallback: try common keys
              const possibleKeys = ['properties', 'results', 'listings'];
              for (const key of possibleKeys) {
                if (Array.isArray(response[key])) {
                  properties = response[key];
                  break;
                }
              }
              if (properties.length === 0) {
                properties = Object.values(response).filter(v => typeof v === 'object');
              }
            }
          }

          // Filter out null/undefined properties and check for duplicates
          const validProperties = properties.filter(p => p != null);
          const propertiesWithDuplicateStatus = await checkDuplicates(validProperties);
          
          return {
            success: true,
            properties: propertiesWithDuplicateStatus,
            count: propertiesWithDuplicateStatus.length
          };
        } catch (error: any) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: `Failed to fetch properties: ${error.message}` });
        }
      }),

    // Import selected properties
    importSelected: adminProcedure
      .input(z.object({
        propertyIds: z.array(z.string()),
        type: z.enum(['all', 'featured', 'sold_pending']),
      }))
      .mutation(async ({ input }) => {
        const { importSelectedProperties } = await import("./idx-sync");
        const result = await importSelectedProperties(input.propertyIds, input.type);
        return result;
      }),
  }),

  // Contact form router
  contact: router({ submitPropertyInquiry: publicProcedure
      .input(z.object({
        name: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
        message: z.string(),
        propertyAddress: z.string(),
        propertySlug: z.string(),
      }))
      .mutation(async ({ input }) => {        const apiKey = process.env.manus_fub_landing2;
        if (!apiKey) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Follow Up Boss API key not configured' });
        }

        try {
          const response = await fetch('https://api.followupboss.com/v1/events', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Basic ${Buffer.from(apiKey + ':').toString('base64')}`,
            },
            body: JSON.stringify({
              source: 'Milton Coste Property Website',
              type: 'PropertyInquiry',
              person: {
                firstName: input.name.split(' ')[0] || input.name,
                lastName: input.name.split(' ').slice(1).join(' ') || '',
                emails: [{ value: input.email }],
                phones: input.phone ? [{ value: input.phone }] : [],
              },
              message: `Property Inquiry: ${input.propertyAddress}\n\n${input.message}\n\nProperty Link: ${process.env.VITE_APP_ID ? `https://${process.env.VITE_APP_ID}.manus.space/property/${input.propertySlug}` : input.propertySlug}`,
            }),
          });

          if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Follow Up Boss API error: ${response.status} ${errorText}`);
          }

          return { success: true };
        } catch (error: any) {
          console.error('Follow Up Boss submission error:', error);
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: `Failed to submit inquiry: ${error.message}` });
        }
      }),
  }),

  // Properties router
  properties: router({
    list: publicProcedure
      .input(z.object({
        search: z.string().optional(),
        neighborhood: z.string().optional(),
        borough: z.string().optional(),
        minPrice: z.number().optional(),
        maxPrice: z.number().optional(),
        bedrooms: z.string().optional(),
        bathrooms: z.string().optional(),
        propertyType: z.string().optional(),
        availableOnly: z.boolean().optional(),
      }))
      .query(async ({ input }) => {
        return db.getAllProperties(input);
      }),

    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getPropertyById(input);
      }),

    getBySlug: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return db.getPropertyBySlug(input);
      }),

    getFeatured: publicProcedure
      .input(z.number().optional())
      .query(async ({ input }) => {
        return db.getFeaturedProperties(input);
      }),

    create: adminProcedure
      .input(z.object({
        slug: z.string(),
        address: z.string(),
        buildingAddress: z.string().optional(),
        unit: z.string().optional(),
        neighborhood: z.string().optional(),
        borough: z.string().optional(),
        zipcode: z.string().optional(),
        latitude: z.string().optional(),
        longitude: z.string().optional(),
        price: z.number(),
        bedrooms: z.string().optional(),
        bathrooms: z.string().optional(),
        squareFeet: z.number().optional(),
        rented: z.number().optional(),
        status: z.string().optional(),
        listingType: z.string().optional(),
        propertyType: z.string().optional(),
        featured: z.number().optional(),
        images: z.string().optional(),
        localImages: z.string().optional(),
        localImage: z.string().optional(),
        videoUrl: z.string().optional(),
        matterportUrl: z.string().optional(),
        hasVirtualTour: z.number().optional(),
        description: z.string().optional(),
        amenities: z.string().optional(),
        features: z.string().optional(),
        transitStations: z.string().optional(),
        rentalHistory: z.string().optional(),
        nearbyPlaces: z.string().optional(),
        roomCount: z.string().optional(),
        daysOnMarket: z.number().optional(),
        yearBuilt: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createProperty(input);
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          slug: z.string().optional(),
          address: z.string().optional(),
          price: z.number().optional(),
          description: z.string().optional(),
          featured: z.number().optional(),
          rented: z.number().optional(),
        }).passthrough(),
      }))
      .mutation(async ({ input }) => {
        await db.updateProperty(input.id, input.data);
        return { success: true };
      }),

    delete: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        await db.deleteProperty(input);
        return { success: true };
      }),

    duplicate: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        const property = await db.getPropertyById(input);
        if (!property) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Property not found' });
        }

        // Generate unique slug
        const timestamp = Date.now();
        const newSlug = `${property.slug}-copy-${timestamp}`;

        // Create duplicate with modified fields
        const duplicateData = {
          ...property,
          id: undefined as any, // Remove ID to create new
          slug: newSlug,
          address: `${property.address} (Copy)`,
          featured: 0,
          status: 'draft',
          createdAt: undefined as any,
          updatedAt: undefined as any,
        };

        await db.createProperty(duplicateData);
        // Get the newly created property by slug
        const newProperty = await db.getPropertyBySlug(newSlug);
        return { success: true, id: newProperty?.id, slug: newSlug };
      }),

    stats: publicProcedure.query(async () => {
      return db.getPropertyStats();
    }),
  }),

  // Buildings router
  buildings: router({
    list: publicProcedure.query(async () => {
      return db.getAllBuildings();
    }),

    getBySlug: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return db.getBuildingBySlug(input);
      }),

    getProperties: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return db.getPropertiesByBuilding(input);
      }),
  }),

  // Neighborhoods router
  neighborhoods: router({
    list: publicProcedure.query(async () => {
      return db.getAllNeighborhoods();
    }),

    getBySlug: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return db.getNeighborhoodBySlug(input);
      }),

    getProperties: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return db.getPropertiesByNeighborhood(input);
      }),

    batchUpdate: adminProcedure
      .input(z.array(z.object({
        name: z.string(),
        data: z.object({
          description: z.string().optional(),
          features: z.string().optional(),
          demographics: z.string().optional(),
          transit: z.string().optional(),
          schools: z.string().optional(),
        }),
      })))
      .mutation(async ({ input }) => {
        return db.batchUpdateNeighborhoods(input);
      }),
  }),

  // Blog router
  blog: router({
    list: publicProcedure
      .input(z.object({
        category: z.string().optional(),
        search: z.string().optional(),
      }).optional())
      .query(async ({ input }) => {
      return db.getAllBlogPosts(input);
    }),

    getBySlug: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return db.getBlogPostBySlug(input);
      }),

    create: adminProcedure
      .input(z.object({
        title: z.string(),
        slug: z.string(),
        excerpt: z.string().optional(),
        content: z.string(),
        category: z.string().optional(),
        tags: z.string().optional(),
        featuredImage: z.string().optional(),
        publishedAt: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createBlogPost(input);
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          title: z.string().optional(),
          slug: z.string().optional(),
          excerpt: z.string().optional(),
          content: z.string().optional(),
          category: z.string().optional(),
          tags: z.string().optional(),
          featuredImage: z.string().optional(),
          publishedAt: z.date().optional(),
        }),
      }))
      .mutation(async ({ input }) => {
        return db.updateBlogPost(input.id, input.data);
      }),

    delete: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        return db.deleteBlogPost(input);
      }),
  }),

  // AI content generation router
  ai: router({
    generateDescription: adminProcedure
      .input(z.object({
        address: z.string(),
        neighborhood: z.string(),
        bedrooms: z.string(),
        bathrooms: z.string(),
        price: z.number(),
        squareFeet: z.number().optional(),
        amenities: z.array(z.string()).optional(),
        features: z.array(z.string()).optional(),
      }))
      .mutation(async ({ input }) => {
        const amenitiesList = input.amenities?.join(", ") || "N/A";
        const featuresList = input.features?.join(", ") || "N/A";
        
        const prompt = `Generate a compelling, SEO-optimized property description for a NYC rental listing.

Property Details:
- Address: ${input.address}
- Neighborhood: ${input.neighborhood}
- Bedrooms: ${input.bedrooms}
- Bathrooms: ${input.bathrooms}
- Price: $${input.price}/month
- Square Feet: ${input.squareFeet || "N/A"}
- Amenities: ${amenitiesList}
- Features: ${featuresList}

Agent Information:
- Name: ${AGENT_BRANDING.name}
- Title: ${AGENT_BRANDING.title}
- Company: ${AGENT_BRANDING.company}
- Phone: ${AGENT_BRANDING.phone}
- Email: ${AGENT_BRANDING.email}

Write a professional, engaging description (200-300 words) that highlights the property's best features, neighborhood benefits, and includes a call-to-action to contact ${AGENT_BRANDING.name} for a showing. Include contact information at the end.`;

        const response = await invokeLLM({
          messages: [
            { role: "system", content: "You are a professional real estate copywriter specializing in NYC rentals." },
            { role: "user", content: prompt }
          ],
        });

        return {
          description: response.choices[0].message.content || "",
        };
      }),

    generateSocialMedia: adminProcedure
      .input(z.object({
        platform: z.enum(["instagram", "facebook", "linkedin"]),
        address: z.string(),
        neighborhood: z.string(),
        bedrooms: z.string(),
        bathrooms: z.string(),
        price: z.number(),
        amenities: z.array(z.string()).optional(),
      }))
      .mutation(async ({ input }) => {
        const amenitiesList = input.amenities?.join(", ") || "N/A";
        
        let platformInstructions = "";
        if (input.platform === "instagram") {
          platformInstructions = "Create an engaging Instagram caption with emojis and 30 relevant hashtags. Keep it concise and visually appealing.";
        } else if (input.platform === "facebook") {
          platformInstructions = "Create a detailed Facebook post with neighborhood information and property highlights. Include a call-to-action.";
        } else if (input.platform === "linkedin") {
          platformInstructions = "Create a professional LinkedIn post with market analysis and investment perspective. Keep it business-focused.";
        }

        const prompt = `${platformInstructions}

Property Details:
- Address: ${input.address}
- Neighborhood: ${input.neighborhood}
- Bedrooms: ${input.bedrooms}
- Bathrooms: ${input.bathrooms}
- Price: $${input.price}/month
- Amenities: ${amenitiesList}

Agent Information:
- Name: ${AGENT_BRANDING.name}
- Company: ${AGENT_BRANDING.company}
- Phone: ${AGENT_BRANDING.phone}
- Email: ${AGENT_BRANDING.email}
- Instagram: ${AGENT_BRANDING.social.instagram}

Include agent contact information and branding at the end.`;

        const response = await invokeLLM({
          messages: [
            { role: "system", content: "You are a social media marketing expert for real estate." },
            { role: "user", content: prompt }
          ],
        });

        return {
          content: response.choices[0].message.content || "",
        };
      }),

    generateHashtags: adminProcedure
      .input(z.object({
        neighborhood: z.string(),
        propertyType: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const prompt = `Generate 30 relevant Instagram hashtags for a NYC rental property in ${input.neighborhood}. Include neighborhood-specific, NYC real estate, and general rental hashtags. Format as a space-separated list.`;

        const response = await invokeLLM({
          messages: [
            { role: "system", content: "You are a social media hashtag expert." },
            { role: "user", content: prompt }
          ],
        });

        return {
          hashtags: response.choices[0].message.content || "",
        };
      }),
  }),

  // Mortgage rates (mock data for now)
  mortgage: router({
    getRates: publicProcedure.query(async () => {
      // In production, this would call a real mortgage rates API
      return {
        thirtyYear: 6.89,
        fifteenYear: 6.15,
        fha: 6.45,
        va: 6.25,
        lastUpdated: new Date().toISOString(),
      };
    }),
  }),

  // Settings router
  settings: router({
    getFeaturedSettings: publicProcedure
      .query(async () => {
        const showForRent = await db.getSetting('featured_show_for_rent');
        const showForSale = await db.getSetting('featured_show_for_sale');
        const showSold = await db.getSetting('featured_show_sold');
        const showRented = await db.getSetting('featured_show_rented');

        return {
          showForRent: showForRent === 'true' || showForRent === null, // default true
          showForSale: showForSale === 'true' || showForSale === null, // default true
          showSold: showSold === 'true',
          showRented: showRented === 'true',
        };
      }),

    updateFeaturedSettings: adminProcedure
      .input(z.object({
        showForRent: z.boolean(),
        showForSale: z.boolean(),
        showSold: z.boolean(),
        showRented: z.boolean(),
      }))
      .mutation(async ({ input }) => {
        await db.setSetting('featured_show_for_rent', String(input.showForRent));
        await db.setSetting('featured_show_for_sale', String(input.showForSale));
        await db.setSetting('featured_show_sold', String(input.showSold));
        await db.setSetting('featured_show_rented', String(input.showRented));
        return { success: true };
      }),
  }),

  // Social Media Management - TEMPORARILY DISABLED (needs socialMedia table functions in db.ts)
  // socialMedia: router({
  //   list: publicProcedure.query(async () => {
  //     return await db.getAllSocialMedia();
  //   }),
  //   update: adminProcedure
  //     .input(z.object({
  //       id: z.number(),
  //       url: z.string().optional(),
  //       visible: z.boolean().optional(),
  //     }))
  //     .mutation(async ({ input }) => {
  //       await db.updateSocialMedia(input.id, {
  //         url: input.url,
  //         visible: input.visible,
  //       });
  //       return { success: true };
  //     }),
  // }),

  // Menu Management - TEMPORARILY DISABLED (needs menuItems table functions in db.ts)
  // menu: router({
  //   list: publicProcedure.query(async () => {
  //     return await db.getAllMenuItems();
  //   }),
  //   create: adminProcedure
  //     .input(z.object({
  //       label: z.string(),
  //       url: z.string(),
  //       order: z.number(),
  //       isExternal: z.boolean().default(false),
  //       location: z.string().default('main'),
  //       visible: z.boolean().default(true),
  //     }))
  //     .mutation(async ({ input }) => {
  //       const id = await db.createMenuItem(input);
  //       return { id };
  //     }),
  //   update: adminProcedure
  //     .input(z.object({
  //       id: z.number(),
  //       label: z.string().optional(),
  //       url: z.string().optional(),
  //       order: z.number().optional(),
  //       isExternal: z.boolean().optional(),
  //       location: z.string().optional(),
  //       visible: z.boolean().optional(),
  //     }))
  //     .mutation(async ({ input }) => {
  //       const { id, ...data } = input;
  //       await db.updateMenuItem(id, data);
  //       return { success: true };
  //     }),
  //   delete: adminProcedure
  //     .input(z.object({ id: z.number() }))
  //     .mutation(async ({ input }) => {
  //       await db.deleteMenuItem(input.id);
  //       return { success: true };
  //     }),
  // }),

  // Pages Management - TEMPORARILY DISABLED (needs pages table in schema)
  // pages: router({
  //   list: publicProcedure.query(async () => {
  //     return await db.getAllPages();
  //   }),
  //   getBySlug: publicProcedure
  //     .input(z.object({ slug: z.string() }))
  //     .query(async ({ input }) => {
  //       return await db.getPageBySlug(input.slug);
  //     }),
  //   create: adminProcedure
  //     .input(z.object({
  //       title: z.string(),
  //       slug: z.string(),
  //       content: z.string(),
  //       headerImage: z.string().optional(),
  //       published: z.boolean().default(false),
  //     }))
  //     .mutation(async ({ input }) => {
  //       const id = await db.createPage(input);
  //       return { id };
  //     }),
  //   update: adminProcedure
  //     .input(z.object({
  //       id: z.number(),
  //       title: z.string().optional(),
  //       slug: z.string().optional(),
  //       content: z.string().optional(),
  //       headerImage: z.string().optional(),
  //       published: z.boolean().optional(),
  //     }))
  //     .mutation(async ({ input }) => {
  //       const { id, ...data } = input;
  //       await db.updatePage(id, data);
  //       return { success: true };
  //     }),
  //   delete: adminProcedure
  //     .input(z.object({ id: z.number() }))
  //     .mutation(async ({ input }) => {
  //       await db.deletePage(input.id);
  //       return { success: true };
  //     }),
  // }),
});

export type AppRouter = typeof appRouter;
