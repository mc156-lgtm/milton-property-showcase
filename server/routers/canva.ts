import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { eq } from "drizzle-orm";
import { users, properties } from "../../drizzle/schema";
import { 
  createDesignWithAutofill, 
  listBrandTemplates,
  uploadAsset,
  exportDesign,
  refreshAccessToken
} from "../_core/canva";

/**
 * Canva integration router for design creation and management
 */
export const canvaRouter = router({
  /**
   * Create a design from a property
   */
  createDesignFromProperty: protectedProcedure
    .input(
      z.object({
        propertyId: z.number(),
        templateId: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) {
        throw new Error("Database not available");
      }

      // Get user's Canva tokens
      const userResult = await db
        .select()
        .from(users)
        .where(eq(users.id, ctx.user.id))
        .limit(1);

      if (!userResult[0] || !userResult[0].canvaAccessToken) {
        throw new Error("Canva not connected. Please connect your Canva account first.");
      }

      let accessToken = userResult[0].canvaAccessToken;

      // Check if token is expired and refresh if needed
      if (userResult[0].canvaTokenExpiry && userResult[0].canvaTokenExpiry < new Date()) {
        if (!userResult[0].canvaRefreshToken) {
          throw new Error("Canva token expired. Please reconnect your account.");
        }

        const tokens = await refreshAccessToken(userResult[0].canvaRefreshToken);
        accessToken = tokens.access_token;

        // Update tokens in database
        await db
          .update(users)
          .set({
            canvaAccessToken: tokens.access_token,
            canvaRefreshToken: tokens.refresh_token,
            canvaTokenExpiry: new Date(Date.now() + tokens.expires_in * 1000),
          })
          .where(eq(users.id, ctx.user.id));
      }

      // Get property data
      const propertyResult = await db
        .select()
        .from(properties)
        .where(eq(properties.id, input.propertyId))
        .limit(1);

      if (!propertyResult[0]) {
        throw new Error("Property not found");
      }

      const property = propertyResult[0];
      const images = property.images ? JSON.parse(property.images) : [];

      // For now, return a design URL that opens Canva's design creation page
      // In a full implementation, you would:
      // 1. Upload property images to Canva
      // 2. Create a design with autofill API
      // 3. Return the design ID and edit URL

      // Generate Canva design URL (this opens Canva with ability to create new design)
      const designUrl = `https://www.canva.com/create`;

      return {
        success: true,
        designUrl,
        property: {
          address: property.address,
          price: property.price,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          images: images.slice(0, 5), // First 5 images
        },
        message: "Design creation initiated. You'll be redirected to Canva to create your marketing material.",
      };
    }),

  /**
   * List available brand templates
   */
  listTemplates: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) {
      throw new Error("Database not available");
    }

    // Get user's Canva tokens
    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.id, ctx.user.id))
      .limit(1);

    if (!userResult[0] || !userResult[0].canvaAccessToken) {
      throw new Error("Canva not connected");
    }

    let accessToken = userResult[0].canvaAccessToken;

    // Check if token is expired
    if (userResult[0].canvaTokenExpiry && userResult[0].canvaTokenExpiry < new Date()) {
      if (!userResult[0].canvaRefreshToken) {
        throw new Error("Canva token expired");
      }

      const tokens = await refreshAccessToken(userResult[0].canvaRefreshToken);
      accessToken = tokens.access_token;

      await db
        .update(users)
        .set({
          canvaAccessToken: tokens.access_token,
          canvaRefreshToken: tokens.refresh_token,
          canvaTokenExpiry: new Date(Date.now() + tokens.expires_in * 1000),
        })
        .where(eq(users.id, ctx.user.id));
    }

    try {
      const templates = await listBrandTemplates(accessToken);
      return templates;
    } catch (error) {
      console.error("Failed to list templates:", error);
      return { items: [] };
    }
  }),

  /**
   * Get property data for design
   */
  getPropertyForDesign: protectedProcedure
    .input(z.object({ propertyId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new Error("Database not available");
      }

      const propertyResult = await db
        .select()
        .from(properties)
        .where(eq(properties.id, input.propertyId))
        .limit(1);

      if (!propertyResult[0]) {
        throw new Error("Property not found");
      }

      const property = propertyResult[0];
      const images = property.images ? JSON.parse(property.images) : [];

      return {
        id: property.id,
        address: property.address,
        neighborhood: property.neighborhood,
        borough: property.borough,
        price: property.price,
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        description: property.description,
        images: images,
        featured: property.featured === 1,
        rented: property.rented === 1,
      };
    }),
});
