import { Button } from "@/components/ui/button";
import carImage from "@assets/stock_images/modern_white_car_sed_0410453f.jpg";
import houseImage from "@assets/stock_images/modern_luxury_villa__c8afbb8e.jpg";
import phoneImage from "@assets/stock_images/latest_smartphone_bl_869c9abb.jpg";
import laptopImage from "@assets/stock_images/modern_laptop_open_o_82812261.jpg";

export const MOCK_LISTINGS = [
  {
    id: "1",
    title: "Mercedes-Benz C-Class 2023 - Excellent Condition",
    price: "8,500,000 DZD",
    location: "Algiers, Hydra",
    date: "Today",
    image: carImage,
    category: "Vehicles",
    isFeatured: true,
    description: "Selling my Mercedes C-Class, barely used, low mileage (15,000km). Full options, panoramic roof, leather interior. Maintenance done at dealership."
  },
  {
    id: "2",
    title: "Modern Villa with Pool in Oran",
    price: "45,000,000 DZD",
    location: "Oran, Canastel",
    date: "Yesterday",
    image: houseImage,
    category: "Real Estate",
    isFeatured: true,
    description: "Beautiful 2-story villa with private swimming pool, large garden, and garage for 2 cars. 5 bedrooms, 3 bathrooms. Quiet neighborhood."
  },
  {
    id: "3",
    title: "iPhone 15 Pro Max - 256GB Titanium",
    price: "280,000 DZD",
    location: "Setif, Center",
    date: "2 hours ago",
    image: phoneImage,
    category: "Phones",
    isFeatured: false,
    description: "Brand new sealed in box. iPhone 15 Pro Max, Natural Titanium color. 1 year warranty."
  },
  {
    id: "4",
    title: "MacBook Pro M3 14-inch - Space Gray",
    price: "320,000 DZD",
    location: "Algiers, Bab Ezzouar",
    date: "5 hours ago",
    image: laptopImage,
    category: "Computing",
    isFeatured: false,
    description: "MacBook Pro M3, 16GB RAM, 512GB SSD. Used for 2 months, perfect condition. Comes with original charger and box."
  },
  {
    id: "5",
    title: "Apartment F3 for Rent",
    price: "45,000 DZD/mo",
    location: "Blida, Ouled Yaich",
    date: "Yesterday",
    image: houseImage, // Reusing for mockup
    category: "Real Estate",
    isFeatured: false,
    description: "Clean F3 apartment on 3rd floor. Elevator available. Close to schools and shops."
  },
  {
    id: "6",
    title: "Gaming PC - RTX 4070, i7 13th Gen",
    price: "250,000 DZD",
    location: "Constantine",
    date: "3 days ago",
    image: laptopImage, // Reusing for mockup
    category: "Computing",
    isFeatured: true,
    description: "High-end gaming PC. Runs all modern games at 1440p ultra. RGB lighting, liquid cooling."
  },
];
