import { storage } from "./storage";

const seedListings = [
  {
    title: "Mercedes-Benz C-Class 2023 - Excellent Condition",
    description: "Selling my Mercedes C-Class, barely used, low mileage (15,000km). Full options, panoramic roof, leather interior. Maintenance done at dealership.",
    price: 8500000,
    currency: "DZD",
    category: "Vehicles",
    location: "Algiers, Hydra",
    condition: "Used - Excellent",
    brand: "Mercedes-Benz",
    images: ["/api/placeholder/car"],
    isFeatured: true,
    sellerName: "Ahmed K.",
    sellerPhone: "+213 555 123 456"
  },
  {
    title: "Modern Villa with Pool in Oran",
    description: "Beautiful 2-story villa with private swimming pool, large garden, and garage for 2 cars. 5 bedrooms, 3 bathrooms. Quiet neighborhood.",
    price: 45000000,
    currency: "DZD",
    category: "Real Estate",
    location: "Oran, Canastel",
    condition: "New",
    brand: null,
    images: ["/api/placeholder/house"],
    isFeatured: true,
    sellerName: "Fatima B.",
    sellerPhone: "+213 555 234 567"
  },
  {
    title: "iPhone 15 Pro Max - 256GB Titanium",
    description: "Brand new sealed in box. iPhone 15 Pro Max, Natural Titanium color. 1 year warranty.",
    price: 280000,
    currency: "DZD",
    category: "Phones",
    location: "Setif, Center",
    condition: "New - Sealed",
    brand: "Apple",
    images: ["/api/placeholder/phone"],
    isFeatured: false,
    sellerName: "Karim M.",
    sellerPhone: "+213 555 345 678"
  },
  {
    title: "MacBook Pro M3 14-inch - Space Gray",
    description: "MacBook Pro M3, 16GB RAM, 512GB SSD. Used for 2 months, perfect condition. Comes with original charger and box.",
    price: 320000,
    currency: "DZD",
    category: "Computing",
    location: "Algiers, Bab Ezzouar",
    condition: "Used - Like New",
    brand: "Apple",
    images: ["/api/placeholder/laptop"],
    isFeatured: false,
    sellerName: "Sara D.",
    sellerPhone: "+213 555 456 789"
  },
  {
    title: "Apartment F3 for Rent",
    description: "Clean F3 apartment on 3rd floor. Elevator available. Close to schools and shops.",
    price: 45000,
    currency: "DZD",
    category: "Real Estate",
    location: "Blida, Ouled Yaich",
    condition: "Good",
    brand: null,
    images: ["/api/placeholder/apartment"],
    isFeatured: false,
    sellerName: "Mohamed A.",
    sellerPhone: "+213 555 567 890"
  },
  {
    title: "Gaming PC - RTX 4070, i7 13th Gen",
    description: "High-end gaming PC. Runs all modern games at 1440p ultra. RGB lighting, liquid cooling.",
    price: 250000,
    currency: "DZD",
    category: "Computing",
    location: "Constantine",
    condition: "Used - Excellent",
    brand: "Custom Build",
    images: ["/api/placeholder/pc"],
    isFeatured: true,
    sellerName: "Youcef H.",
    sellerPhone: "+213 555 678 901"
  }
];

async function seed() {
  console.log("Seeding database...");
  
  try {
    for (const listing of seedListings) {
      await storage.createListing(listing);
      console.log(`Created listing: ${listing.title}`);
    }
    
    console.log("✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

seed();
