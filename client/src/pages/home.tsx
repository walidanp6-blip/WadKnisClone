import { Navbar } from "@/components/layout/navbar";
import { CategoryGrid } from "@/components/home/category-grid";
import { ListingCard } from "@/components/listings/listing-card";
import { Button } from "@/components/ui/button";
import { useListings } from "@/hooks/use-listings";
import { formatPrice, formatDate } from "@/lib/format";
import { ArrowRight, Loader2 } from "lucide-react";
import { Link } from "wouter";
import carImage from "@assets/stock_images/modern_white_car_sed_0410453f.jpg";
import houseImage from "@assets/stock_images/modern_luxury_villa__c8afbb8e.jpg";
import phoneImage from "@assets/stock_images/latest_smartphone_bl_869c9abb.jpg";
import laptopImage from "@assets/stock_images/modern_laptop_open_o_82812261.jpg";

const placeholderImages: Record<string, string> = {
  "Vehicles": carImage,
  "Real Estate": houseImage,
  "Phones": phoneImage,
  "Computing": laptopImage,
};

export default function Home() {
  const { data: allListings, isLoading: allLoading } = useListings();
  const { data: featuredListings, isLoading: featuredLoading } = useListings({ isFeatured: true });

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <main className="container mx-auto px-4 py-6">
        {/* Hero Banner Area */}
        <section className="mb-8 rounded-xl bg-gradient-to-r from-primary to-blue-700 p-6 text-primary-foreground md:p-12 shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight md:text-5xl mb-4 font-sans">
              Buy and Sell <br/> Anything in Algeria
            </h1>
            <p className="mb-8 text-blue-100 md:text-lg">
              The most trusted marketplace for cars, real estate, phones, and more. 
              Join millions of users today.
            </p>
            <div className="flex gap-4">
              <Link href="/search">
                <Button size="lg" variant="secondary" className="font-semibold">
                  Browse Listings
                </Button>
              </Link>
              <Link href="/add-listing">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white border-transparent">
                  Sell Now
                </Button>
              </Link>
            </div>
          </div>
          {/* Abstract shapes */}
          <div className="absolute right-0 top-0 h-full w-1/3 bg-white/5 -skew-x-12 translate-x-12 blur-3xl"></div>
          <div className="absolute right-20 bottom-0 h-64 w-64 rounded-full bg-accent/20 blur-3xl"></div>
        </section>

        {/* Categories */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Browse Categories</h2>
          </div>
          <CategoryGrid />
        </section>

        {/* Featured Listings */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Featured Listings</h2>
            <Link href="/search?filter=featured">
              <Button variant="link" className="text-primary">View All <ArrowRight className="ml-1 h-4 w-4" /></Button>
            </Link>
          </div>
          {featuredLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredListings?.map((listing) => (
                <ListingCard 
                  key={listing.id}
                  id={listing.id.toString()}
                  title={listing.title}
                  price={formatPrice(listing.price, listing.currency)}
                  location={listing.location}
                  date={formatDate(listing.createdAt)}
                  image={placeholderImages[listing.category] || carImage}
                  category={listing.category}
                  isFeatured={listing.isFeatured}
                />
              ))}
            </div>
          )}
        </section>

        {/* Recent Listings */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Fresh Recommendations</h2>
             <Link href="/search?sort=newest">
              <Button variant="link" className="text-primary">View All <ArrowRight className="ml-1 h-4 w-4" /></Button>
            </Link>
          </div>
          {allLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {allListings?.slice(0, 8).map((listing) => (
                <ListingCard 
                  key={listing.id}
                  id={listing.id.toString()}
                  title={listing.title}
                  price={formatPrice(listing.price, listing.currency)}
                  location={listing.location}
                  date={formatDate(listing.createdAt)}
                  image={placeholderImages[listing.category] || carImage}
                  category={listing.category}
                  isFeatured={listing.isFeatured}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t bg-muted/30 pt-12 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Ouedkniss</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About Us</li>
                <li>Careers</li>
                <li>Press</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Help & Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Trust & Safety</li>
                <li>Selling Tips</li>
                <li>Buying Tips</li>
                <li>FAQ</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Mobile App</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Download our app for the best experience.
              </p>
              <div className="flex gap-2">
                <div className="h-10 w-32 bg-black rounded-md"></div>
                <div className="h-10 w-32 bg-black rounded-md"></div>
              </div>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground pt-8 border-t">
            &copy; {new Date().getFullYear()} Ouedkniss Clone. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
