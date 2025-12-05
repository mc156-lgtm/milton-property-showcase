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
  closedDate: timestamp("closedDate"),
  
  // Extended IDX fields
  mlsNumber: varchar("mlsNumber", { length: 100 }),
  idxID: varchar("idxID", { length: 100 }),
  listingID: varchar("listingID", { length: 100 }),
  agentName: varchar("agentName", { length: 255 }),
  officeName: varchar("officeName", { length: 255 }),
  halfBathrooms: varchar("halfBathrooms", { length: 10 }),
  monthlyFees: int("monthlyFees"),
  annualTaxes: int("annualTaxes"),
  petsAllowed: tinyint("petsAllowed").default(0),
  furnished: tinyint("furnished").default(0),
  floor: varchar("floor", { length: 20 }),
  buildingFloors: int("buildingFloors"),
  hasElevator: tinyint("hasElevator").default(0),
  hasDoorman: tinyint("hasDoorman").default(0),
  hasConcierge: tinyint("hasConcierge").default(0),
  hasGym: tinyint("hasGym").default(0),
  hasPool: tinyint("hasPool").default(0),
  hasStorage: tinyint("hasStorage").default(0),
  hasOutdoorSpace: tinyint("hasOutdoorSpace").default(0),
  parking: varchar("parking", { length: 100 }),
  parkingSpaces: int("parkingSpaces"),
  lotSize: varchar("lotSize", { length: 50 }),
  heatingType: varchar("heatingType", { length: 100 }),
  coolingType: varchar("coolingType", { length: 100 }),
  laundryType: varchar("laundryType", { length: 100 }),
  utilitiesIncluded: varchar("utilitiesIncluded", { length: 255 }),
  viewType: varchar("viewType", { length: 100 }),
  exposure: varchar("exposure", { length: 50 }),
  availableDate: timestamp("availableDate"),
  leaseTerms: varchar("leaseTerms", { length: 255 }),
  securityDeposit: int("securityDeposit"),
  brokerFee: varchar("brokerFee", { length: 100 }),
  schoolDistrict: varchar("schoolDistrict", { length: 100 }),
  walkScore: int("walkScore"),
  transitScore: int("transitScore"),
  bikeScore: int("bikeScore"),
  subdivision: varchar("subdivision", { length: 100 }),
  zoning: varchar("zoning", { length: 100 }),
  constructionType: varchar("constructionType", { length: 100 }),
  roofType: varchar("roofType", { length: 100 }),
  foundationType: varchar("foundationType", { length: 100 }),
  hasBasement: tinyint("hasBasement").default(0),
  hasAttic: tinyint("hasAttic").default(0),
  fireplaceCount: int("fireplaceCount"),
  isWaterfront: tinyint("isWaterfront").default(0),
  isGated: tinyint("isGated").default(0),
  
  // Store raw IDX data for reference
  idxRawData: text("idxRawData"), // Full JSON from IDX Broker
  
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
  imageUrl: varchar("imageUrl", { length: 255 }), // Main neighborhood image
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
 * Site settings table - stores global site configuration
 */
export const siteSettings = mysqlTable("siteSettings", {
  id: int("id").autoincrement().primaryKey(),
  settingKey: varchar("settingKey", { length: 100 }).notNull().unique(),
  settingValue: text("settingValue"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SiteSetting = typeof siteSettings.$inferSelect;
export type InsertSiteSetting = typeof siteSettings.$inferInsert;

/**
 * Pages table - stores editable content pages
 */
export const pages = mysqlTable("pages", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content"), // Markdown content
  headerImage: varchar("headerImage", { length: 500 }),
  metaTitle: varchar("metaTitle", { length: 255 }),
  metaDescription: text("metaDescription"),
  published: tinyint("published").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Page = typeof pages.$inferSelect;
export type InsertPage = typeof pages.$inferInsert;

/**
 * Menu items table - stores navigation menu structure
 */
export const menuItems = mysqlTable("menuItems", {
  id: int("id").autoincrement().primaryKey(),
  label: varchar("label", { length: 100 }).notNull(),
  url: varchar("url", { length: 500 }).notNull(),
  location: varchar("location", { length: 50 }).default("main").notNull(), // Menu preset/location (main, footer, services, etc.)
  parentId: int("parentId"), // For submenus
  order: int("order").default(0).notNull(),
  isExternal: tinyint("isExternal").default(0).notNull(),
  icon: varchar("icon", { length: 50 }), // Optional icon name
  visible: tinyint("visible").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type MenuItem = typeof menuItems.$inferSelect;
export type InsertMenuItem = typeof menuItems.$inferInsert;

/**
 * Social media links table
 */
export const socialMedia = mysqlTable("socialMedia", {
  id: int("id").autoincrement().primaryKey(),
  platform: varchar("platform", { length: 50 }).notNull().unique(), // instagram, twitter, etc
  url: varchar("url", { length: 500 }).notNull(),
  visible: tinyint("visible").default(1).notNull(),
  order: int("order").default(0).notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SocialMedia = typeof socialMedia.$inferSelect;
export type InsertSocialMedia = typeof socialMedia.$inferInsert;

