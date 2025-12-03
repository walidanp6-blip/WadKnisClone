import { Navbar } from "@/components/layout/navbar";
import { ListingCard } from "@/components/listings/listing-card";
import { useListings } from "@/hooks/use-listings";
import { formatPrice, formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue, 
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Filter, Loader2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useState } from "react";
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

export default function SearchResults() {
  const [category, setCategory] = useState<string>();
  const { data: listings, isLoading } = useListings({ category });

  return (
    <div className="min-h-screen bg-background pb-10">
      <Navbar />
      
      <main className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-6">
          
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
            <div className="flex items-center justify-between md:hidden">
              <h2 className="font-bold text-lg">Filters</h2>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" /> Filter
              </Button>
            </div>

            <div className="hidden md:block space-y-6 bg-card p-4 rounded-xl border shadow-sm h-fit sticky top-24">
              <div>
                <h3 className="font-semibold mb-4">Category</h3>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Vehicles">Vehicles</SelectItem>
                    <SelectItem value="Real Estate">Real Estate</SelectItem>
                    <SelectItem value="Phones">Phones</SelectItem>
                    <SelectItem value="Computing">Computing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Accordion type="single" collapsible defaultValue="location" className="w-full">
                <AccordionItem value="location" className="border-none">
                  <AccordionTrigger className="py-2 hover:no-underline">Location</AccordionTrigger>
                  <AccordionContent>
                     <div className="space-y-2 pt-2">
                       <div className="flex items-center space-x-2">
                         <Checkbox id="algiers" />
                         <Label htmlFor="algiers">Algiers</Label>
                       </div>
                       <div className="flex items-center space-x-2">
                         <Checkbox id="oran" />
                         <Label htmlFor="oran">Oran</Label>
                       </div>
                       <div className="flex items-center space-x-2">
                         <Checkbox id="setif" />
                         <Label htmlFor="setif">Setif</Label>
                       </div>
                       <div className="flex items-center space-x-2">
                         <Checkbox id="constantine" />
                         <Label htmlFor="constantine">Constantine</Label>
                       </div>
                     </div>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="price" className="border-none">
                  <AccordionTrigger className="py-2 hover:no-underline">Price Range</AccordionTrigger>
                  <AccordionContent>
                    <div className="pt-4 px-1">
                      <Slider defaultValue={[50]} max={100} step={1} />
                      <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                        <span>0 DZD</span>
                        <span>Max</span>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <Button className="w-full" onClick={() => setCategory(undefined)}>Clear Filters</Button>
            </div>
          </aside>

          {/* Results Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold">
                Search Results
                {listings && <span className="text-muted-foreground text-lg font-normal ml-2">({listings.length} items)</span>}
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground hidden sm:inline">Sort by:</span>
                <Select defaultValue="newest">
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {listings?.map((listing) => (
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
                
                {listings && listings.length > 0 && (
                  <div className="mt-8 flex justify-center">
                    <Button variant="outline" className="w-full md:w-auto">Load More Results</Button>
                  </div>
                )}

                {listings && listings.length === 0 && (
                  <div className="text-center py-20">
                    <p className="text-muted-foreground text-lg">No listings found. Try adjusting your filters.</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
