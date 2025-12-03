import { Navbar } from "@/components/layout/navbar";
import { ListingCard } from "@/components/listings/listing-card";
import { MOCK_LISTINGS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { Filter, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function SearchResults() {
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
                <Select defaultValue="all">
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="vehicles">Vehicles</SelectItem>
                    <SelectItem value="real-estate">Real Estate</SelectItem>
                    <SelectItem value="phones">Phones</SelectItem>
                    <SelectItem value="computers">Computers</SelectItem>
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

              <Button className="w-full">Apply Filters</Button>
            </div>
          </aside>

          {/* Results Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold">
                Search Results
                <span className="text-muted-foreground text-lg font-normal ml-2">({MOCK_LISTINGS.length} items)</span>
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

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {MOCK_LISTINGS.map((listing) => (
                <ListingCard key={listing.id} {...listing} />
              ))}
              {MOCK_LISTINGS.map((listing) => (
                <ListingCard key={`${listing.id}-dup`} {...listing} id={`${listing.id}-dup`} />
              ))}
            </div>
            
            <div className="mt-8 flex justify-center">
               <Button variant="outline" className="w-full md:w-auto">Load More Results</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
