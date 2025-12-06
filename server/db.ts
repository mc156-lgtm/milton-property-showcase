import { eq, desc, asc, and, or, like, gte, lte, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, properties, buildings, neighborhoods, blogPosts, siteSettings, pages, menuItems, socialMedia, InsertProperty, InsertBuilding, InsertNeighborhood, InsertBlogPost } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Property queries
export async function getAllProperties(filters?: {
  search?: string;
  neighborhood?: string;
  borough?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: string;
  bathrooms?: string;
  propertyType?: string;
  availableOnly?: boolean;
}) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(properties.active, 1)];

  if (filters?.search) {
    conditions.push(
      or(
        like(properties.address, `%${filters.search}%`),
        like(properties.neighborhood, `%${filters.search}%`),
        like(properties.borough, `%${filters.search}%`)
      )!
    );
  }

  if (filters?.neighborhood) {
    conditions.push(eq(properties.neighborhood, filters.neighborhood));
  }

  if (filters?.borough) {
    conditions.push(eq(properties.borough, filters.borough));
  }

  if (filters?.minPrice) {
    conditions.push(gte(properties.price, filters.minPrice));
  }

  if (filters?.maxPrice) {
    conditions.push(lte(properties.price, filters.maxPrice));
  }

  if (filters?.bedrooms) {
    conditions.push(eq(properties.bedrooms, filters.bedrooms));
  }

  if (filters?.bathrooms) {
    conditions.push(eq(properties.bathrooms, filters.bathrooms));
  }

  if (filters?.propertyType) {
    conditions.push(eq(properties.propertyType, filters.propertyType));
  }

  if (filters?.availableOnly) {
    conditions.push(eq(properties.rented, 0));
  }

  return db
    .select()
    .from(properties)
    .where(and(...conditions))
    .orderBy(
      sql`CASE WHEN ${properties.status} = 'active' THEN 0 ELSE 1 END`,
      desc(properties.createdAt)
    );
}

export async function getPropertyById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(properties).where(eq(properties.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getPropertyBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(properties).where(eq(properties.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getFeaturedProperties(limit: number = 6) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(properties)
    .where(and(eq(properties.active, 1), eq(properties.featured, 1)))
    .orderBy(desc(properties.createdAt))
    .limit(limit);
}

export async function createProperty(property: InsertProperty) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(properties).values(property);
  return result;
}

export async function updateProperty(id: number, property: Partial<InsertProperty>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(properties).set(property).where(eq(properties.id, id));
}

export async function deleteProperty(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(properties).where(eq(properties.id, id));
}

// Building queries
export async function getAllBuildings() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(buildings).orderBy(desc(buildings.createdAt));
}

export async function getBuildingBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(buildings).where(eq(buildings.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getPropertiesByBuilding(buildingAddress: string) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(properties)
    .where(and(eq(properties.active, 1), eq(properties.buildingAddress, buildingAddress)))
    .orderBy(desc(properties.createdAt));
}

export async function createBuilding(building: InsertBuilding) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(buildings).values(building);
  return result;
}

// Neighborhood queries
export async function getAllNeighborhoods() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(neighborhoods).orderBy(neighborhoods.name);
}

export async function getNeighborhoodBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(neighborhoods).where(eq(neighborhoods.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getPropertiesByNeighborhood(neighborhoodName: string) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(properties)
    .where(and(eq(properties.active, 1), eq(properties.neighborhood, neighborhoodName)))
    .orderBy(desc(properties.createdAt));
}

export async function createNeighborhood(neighborhood: InsertNeighborhood) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(neighborhoods).values(neighborhood);
  return result;
}

export async function updateNeighborhood(name: string, data: Partial<InsertNeighborhood>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(neighborhoods).set(data).where(eq(neighborhoods.name, name));
  return { success: true };
}

export async function batchUpdateNeighborhoods(updates: Array<{ name: string; data: Partial<InsertNeighborhood> }>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  let updated = 0;
  let errors = 0;

  for (const update of updates) {
    try {
      await db.update(neighborhoods).set(update.data).where(eq(neighborhoods.name, update.name));
      updated++;
    } catch (error) {
      console.error(`Failed to update ${update.name}:`, error);
      errors++;
    }
  }

  return { updated, errors, total: updates.length };
}

// Blog queries
export async function getAllBlogPosts(filters?: { category?: string; search?: string }) {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(blogPosts);
  
  if (filters?.category) {
    query = query.where(eq(blogPosts.category, filters.category)) as any;
  }
  
  if (filters?.search) {
    query = query.where(or(
      like(blogPosts.title, `%${filters.search}%`),
      like(blogPosts.content, `%${filters.search}%`)
    )) as any;
  }

  return query.orderBy(desc(blogPosts.publishedAt));
}

export async function getBlogPostBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createBlogPost(post: InsertBlogPost) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(blogPosts).values(post);
  return result;
}

export async function updateBlogPost(id: number, data: Partial<InsertBlogPost>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(blogPosts).set(data).where(eq(blogPosts.id, id));
  return { success: true };
}

export async function deleteBlogPost(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(blogPosts).where(eq(blogPosts.id, id));
  return { success: true };
}

// Stats queries
export async function getPropertyStats() {
  const db = await getDb();
  if (!db) return { total: 0, available: 0, rented: 0, buildings: 0 };

  const [totalResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(properties)
    .where(eq(properties.active, 1));

  const [availableResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(properties)
    .where(and(eq(properties.active, 1), eq(properties.rented, 0)));

  const [rentedResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(properties)
    .where(and(eq(properties.active, 1), eq(properties.rented, 1)));

  const [buildingsResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(buildings);

  return {
    total: Number(totalResult?.count || 0),
    available: Number(availableResult?.count || 0),
    rented: Number(rentedResult?.count || 0),
    buildings: Number(buildingsResult?.count || 0),
  };
}

// Site Settings queries
export async function getSetting(key: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(siteSettings).where(eq(siteSettings.settingKey, key)).limit(1);
  return result.length > 0 ? result[0].settingValue : null;
}

export async function setSetting(key: string, value: string) {
  const db = await getDb();
  if (!db) return;

  const existing = await db.select().from(siteSettings).where(eq(siteSettings.settingKey, key)).limit(1);
  
  if (existing.length > 0) {
    await db.update(siteSettings).set({ settingValue: value }).where(eq(siteSettings.settingKey, key));
  } else {
    await db.insert(siteSettings).values({ settingKey: key, settingValue: value });
  }
}

export async function getAllSettings() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(siteSettings);
}


// ============================================
// PAGES
// ============================================

export async function getAllPages() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(pages).orderBy(pages.title);
}

export async function getPageBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(pages).where(eq(pages.slug, slug)).limit(1);
  return result[0] || null;
}

export async function createPage(data: { slug: string; title: string; content?: string; headerImage?: string; metaTitle?: string; metaDescription?: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(pages).values(data);
}

export async function updatePage(id: number, data: Partial<{ title: string; content: string; headerImage: string; metaTitle: string; metaDescription: string; published: number }>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(pages).set(data).where(eq(pages.id, id));
}

export async function deletePage(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(pages).where(eq(pages.id, id));
}

// ============================================
// MENU ITEMS
// ============================================

export async function getAllMenuItems() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(menuItems).orderBy(menuItems.order);
}

export async function createMenuItem(data: { label: string; url: string; parentId?: number; order?: number; isExternal?: number; icon?: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(menuItems).values(data);
}

export async function updateMenuItem(id: number, data: Partial<{ label: string; url: string; parentId: number; order: number; isExternal: number; icon: string; visible: number }>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(menuItems).set(data).where(eq(menuItems.id, id));
}

export async function deleteMenuItem(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(menuItems).where(eq(menuItems.id, id));
}

// ============================================
// SOCIAL MEDIA
// ============================================

export async function getAllSocialMedia() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(socialMedia).orderBy(socialMedia.order);
}

export async function updateSocialMedia(platform: string, url: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Upsert: update if exists, insert if not
  await db.insert(socialMedia)
    .values({ platform, url, visible: 1, order: 0 })
    .onDuplicateKeyUpdate({ set: { url, updatedAt: new Date() } });
}

export async function toggleSocialMediaVisibility(platform: string, visible: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(socialMedia).set({ visible }).where(eq(socialMedia.platform, platform));
}
