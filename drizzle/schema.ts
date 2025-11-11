import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, tinyint } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
  // Canva OAuth tokens
  canvaAccessToken: text("canvaAccessToken"),
  canvaRefreshToken: text("canvaRefreshToken"),
  canvaTokenExpiry: timestamp("canvaTokenExpiry"),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Properties table - stores all rental property listings
 */
export const properties = mysqlTable("properties", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  address: varchar("address", { length: 255 }).notNull(),
  buildingAddress: varchar("buildingAddress", { length: 255 }),
  unit: varchar("unit", { length: 50 }),
  neighborhood: varchar("neighborhood", { length: 100 }),
  borough: varchar("borough", { length: 50 }),
  zipcode: varchar("zipcode", { length: 10 }),
  latitude: varchar("latitude", { length: 50 }),
  longitude: varchar("longitude", { length: 50 }),
  price: int("price").notNull(),
  bedrooms: varchar("bedrooms", { length: 10 }),
  bathrooms: varchar("bathrooms", { length: 10 }),
  squareFeet: int("squareFeet"),
  rented: tinyint("rented").default(0).notNull(),
  status: varchar("status", { length: 50 }),
  listingType: varchar("listingType", { length: 50 }),
  propertyType: varchar("propertyType", { length: 100 }),
  active: tinyint("active").default(1).notNull(),
  featured: tinyint("featured").default(0).notNull(),
  images: text("images"), // JSON array
  localImages: text("localImages"), // JSON array
  localImage: varchar("localImage", { length: 255 }),
  videoUrl: varchar("videoUrl", { length: 255 }),
  matterportUrl: varchar("matterportUrl", { length: 255 }),
  hasVirtualTour: tinyint("hasVirtualTour").default(0).notNull(),
  description: text("description"),
  amenities: text("amenities"), // JSON array
  features: text("features"), // JSON array
  transitStations: text("transitStations"), // JSON array
  rentalHistory: text("rentalHistory"), // JSON array
  nearbyPlaces: text("nearbyPlaces"), // JSON array
  roomCount: varchar("roomCount", { length: 50 }),
  daysOnMarket: int("daysOnMarket"),
  yearBuilt: int("yearBuilt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Property = typeof properties.$inferSelect;
export type InsertProperty = typeof properties.$inferInsert;

/**
 * Buildings table - stores building information
 */
export const buildings = mysqlTable("buildings", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  address: varchar("address", { length: 255 }).notNull(),
  neighborhood: varchar("neighborhood", { length: 100 }),
  borough: varchar("borough", { length: 50 }),
  totalUnits: int("totalUnits"),
  description: text("description"),
  amenities: text("amenities"), // JSON array
  images: text("images"), // JSON array
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Building = typeof buildings.$inferSelect;
export type InsertBuilding = typeof buildings.$inferInsert;

/**
 * Neighborhoods table - stores NYC neighborhood profiles
 */
export const neighborhoods = mysqlTable("neighborhoods", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 100 }).notNull(),
  borough: varchar("borough", { length: 50 }),
  description: text("description"),
  medianRent: varchar("medianRent", { length: 50 }), // e.g. "$2,815"
  medianSalePrice: varchar("medianSalePrice", { length: 50 }), // e.g. "$520K"
  pricePerSqFt: varchar("pricePerSqFt", { length: 50 }), // e.g. "$658"
  yoyGrowth: varchar("yoyGrowth", { length: 50 }), // e.g. "+33.3%"
  features: text("features"), // JSON with transit, parks, walkScore, etc.
  demographics: text("demographics"), // JSON
  schools: text("schools"), // JSON array
  restaurants: text("restaurants"), // JSON array
  transit: text("transit"), // JSON array
  parks: text("parks"), // JSON array
  images: text("images"), // JSON array
  seoTitle: varchar("seoTitle", { length: 255 }),
  seoDescription: text("seoDescription"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Neighborhood = typeof neighborhoods.$inferSelect;
export type InsertNeighborhood = typeof neighborhoods.$inferInsert;

/**
 * Blog posts table - stores real estate articles and market updates
 */
export const blogPosts = mysqlTable("blogPosts", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  excerpt: text("excerpt"),
  content: text("content"),
  author: varchar("author", { length: 100 }),
  category: varchar("category", { length: 50 }),
  tags: text("tags"), // JSON array
  featuredImage: varchar("featuredImage", { length: 255 }),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = typeof blogPosts.$inferInsert;

/**
 * Chat conversations table - stores AI assistant conversations
 */
export const chatConversations = mysqlTable("chatConversations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  purpose: mysqlEnum("purpose", ["property_creation", "content_generation", "code_modification", "general"]).default("general").notNull(),
  status: mysqlEnum("status", ["active", "completed", "archived"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ChatConversation = typeof chatConversations.$inferSelect;
export type InsertChatConversation = typeof chatConversations.$inferInsert;

/**
 * Chat messages table - stores individual messages in conversations
 */
export const chatMessages = mysqlTable("chatMessages", {
  id: int("id").autoincrement().primaryKey(),
  conversationId: int("conversationId").notNull(),
  role: mysqlEnum("role", ["system", "user", "assistant"]).notNull(),
  content: text("content").notNull(),
  attachments: text("attachments"), // JSON array of file URLs
  functionCall: text("functionCall"), // JSON for tool/function calls
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = typeof chatMessages.$inferInsert;
