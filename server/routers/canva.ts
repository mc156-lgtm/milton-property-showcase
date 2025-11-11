import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { eq } from "drizzle-orm";
import { users, properties } from "../../drizzle/schema";
import { 
  createDesignWithAutofill, 
  listBrandTemplates,
  uploadAssetFromUrl,
  createDesign,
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

      // Upload property images to Canva (up to 5 images)
      const imagesToUpload = images.slice(0, 5);
      const uploadedAssets: Array<{ id: string; url: string }> = [];

      for (let i = 0; i < imagesToUpload.length; i++) {
        try {
          // Convert relative paths to absolute URLs
          let imageUrl = imagesToUpload[i];
          if (imageUrl.startsWith('/')) {
            // Relative path - convert to absolute HTTPS URL
            // Canva requires HTTPS URLs for asset uploads
            const baseUrl = process.env.NODE_ENV === 'production'
              ? 'https://property-showcase.manus.space' // Update this after deployment
              : 'https://3000-iwskmce9ljt065fj2sciy-34733604.manusvm.computer';
            imageUrl = `${baseUrl}${imageUrl}`;
          }

          const asset = await uploadAssetFromUrl(
            accessToken,
            imageUrl,
            `${property.address.replace(/[^a-zA-Z0-9]/g, '_')}_${i + 1}.jpg`
          );
          uploadedAssets.push(asset);
        } catch (error) {
          console.error(`Failed to upload image ${i + 1}:`, error);
          // Continue with other images even if one fails
        }
      }

      if (uploadedAssets.length === 0) {
        throw new Error("Failed to upload any images to Canva");
      }

      // Create design with first image
      const design = await createDesign(
        accessToken,
        `${property.address} - Marketing Material`,
        uploadedAssets[0].id
      );

      return {
        success: true,
        designUrl: design.editUrl,
        designId: design.id,
        uploadedImages: uploadedAssets.length,
        property: {
          address: property.address,
          price: property.price,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          images: images.slice(0, 5),
        },
        message: `Successfully uploaded ${uploadedAssets.length} image(s) and created design. Opening in Canva...`,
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
