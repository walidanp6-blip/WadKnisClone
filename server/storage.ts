import { users, listings, type User, type InsertUser, type Listing, type InsertListing } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, like, gte, lte, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getListings(options?: {
    category?: string;
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    isFeatured?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<Listing[]>;
  getListing(id: number): Promise<Listing | undefined>;
  createListing(listing: InsertListing): Promise<Listing>;
  updateListing(id: number, listing: Partial<InsertListing>): Promise<Listing | undefined>;
  deleteListing(id: number): Promise<boolean>;
  searchListings(query: string): Promise<Listing[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getListings(options: {
    category?: string;
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    isFeatured?: boolean;
    limit?: number;
    offset?: number;
  } = {}): Promise<Listing[]> {
    const { category, location, minPrice, maxPrice, isFeatured, limit = 50, offset = 0 } = options;
    
    const conditions = [];
    if (category) conditions.push(eq(listings.category, category));
    if (location) conditions.push(like(listings.location, `%${location}%`));
    if (minPrice !== undefined) conditions.push(gte(listings.price, minPrice));
    if (maxPrice !== undefined) conditions.push(lte(listings.price, maxPrice));
    if (isFeatured !== undefined) conditions.push(eq(listings.isFeatured, isFeatured));

    return db
      .select()
      .from(listings)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(listings.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getListing(id: number): Promise<Listing | undefined> {
    const [listing] = await db.select().from(listings).where(eq(listings.id, id));
    return listing || undefined;
  }

  async createListing(insertListing: InsertListing): Promise<Listing> {
    const [listing] = await db
      .insert(listings)
      .values(insertListing)
      .returning();
    return listing;
  }

  async updateListing(id: number, updateData: Partial<InsertListing>): Promise<Listing | undefined> {
    const [listing] = await db
      .update(listings)
      .set(updateData)
      .where(eq(listings.id, id))
      .returning();
    return listing || undefined;
  }

  async deleteListing(id: number): Promise<boolean> {
    const result = await db
      .delete(listings)
      .where(eq(listings.id, id))
      .returning();
    return result.length > 0;
  }

  async searchListings(query: string): Promise<Listing[]> {
    const searchPattern = `%${query}%`;
    return db
      .select()
      .from(listings)
      .where(
        sql`${listings.title} ILIKE ${searchPattern} OR ${listings.description} ILIKE ${searchPattern}`
      )
      .orderBy(desc(listings.createdAt))
      .limit(50);
  }
}

export const storage = new DatabaseStorage();
