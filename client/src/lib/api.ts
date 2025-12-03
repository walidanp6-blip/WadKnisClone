import type { Listing, InsertListing } from "@shared/schema";

const API_BASE = "/api";

export async function getListings(params?: {
  category?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  isFeatured?: boolean;
  search?: string;
}): Promise<Listing[]> {
  const queryParams = new URLSearchParams();
  if (params?.category) queryParams.set("category", params.category);
  if (params?.location) queryParams.set("location", params.location);
  if (params?.minPrice !== undefined) queryParams.set("minPrice", params.minPrice.toString());
  if (params?.maxPrice !== undefined) queryParams.set("maxPrice", params.maxPrice.toString());
  if (params?.isFeatured !== undefined) queryParams.set("isFeatured", params.isFeatured.toString());
  if (params?.search) queryParams.set("search", params.search);

  const url = `${API_BASE}/listings${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error("Failed to fetch listings");
  }
  
  return response.json();
}

export async function getListing(id: number): Promise<Listing> {
  const response = await fetch(`${API_BASE}/listings/${id}`);
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Listing not found");
    }
    throw new Error("Failed to fetch listing");
  }
  
  return response.json();
}

export async function createListing(listing: InsertListing): Promise<Listing> {
  const response = await fetch(`${API_BASE}/listings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(listing),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to create listing");
  }
  
  return response.json();
}

export async function updateListing(id: number, listing: Partial<InsertListing>): Promise<Listing> {
  const response = await fetch(`${API_BASE}/listings/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(listing),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to update listing");
  }
  
  return response.json();
}

export async function deleteListing(id: number): Promise<void> {
  const response = await fetch(`${API_BASE}/listings/${id}`, {
    method: "DELETE",
  });
  
  if (!response.ok) {
    throw new Error("Failed to delete listing");
  }
}
