import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MapPin, Calendar, Share2, Flag, Phone, MessageCircle, ShieldCheck, Loader2 } from "lucide-react";
import { useRoute, Link } from "wouter";
import { useListing } from "@/hooks/use-listings";
import { formatPrice, formatDate } from "@/lib/format";
import NotFound from "@/pages/not-found";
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

export default function ListingDetail() {
  const [match, params] = useRoute("/listing/:id");
  const listingId = params?.id ? parseInt(params.id) : 0;
  const { data: listing, isLoading, error } = useListing(listingId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error || !listing) return <NotFound />;

  const placeholderImage = placeholderImages[listing.category] || carImage;

  return (
    <div className="min-h-screen bg-background pb-10">
      <Navbar />
      
      <main className="container mx-auto px-4 py-6">
        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Left Column: Images and Description */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Image Gallery (Mock) */}
            <div className="rounded-xl overflow-hidden border shadow-sm bg-black/5 aspect-[4/3] relative">
              <img 
                src={placeholderImage} 
                alt={listing.title} 
                className="w-full h-full object-contain bg-black"
              />
              <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                1/{listing.images.length || 1} Photos
              </div>
            </div>

            {/* Description Card */}
            <div className="bg-card rounded-xl border shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                   <h1 className="text-2xl md:text-3xl font-bold mb-2">{listing.title}</h1>
                   <div className="flex items-center gap-4 text-muted-foreground text-sm">
                     <span className="flex items-center gap-1"><MapPin className="h-4 w-4"/> {listing.location}</span>
                     <span className="flex items-center gap-1"><Calendar className="h-4 w-4"/> {formatDate(listing.createdAt)}</span>
                     <span className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">{listing.category}</span>
                   </div>
                </div>
                <div className="flex gap-2">
                   <Button variant="outline" size="icon">
                     <Share2 className="h-4 w-4" />
                   </Button>
                   <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                     <Flag className="h-4 w-4" />
                   </Button>
                </div>
              </div>
              
              <Separator className="my-6" />
              
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Description</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {listing.description}
                </p>
              </div>

              <Separator className="my-6" />

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Specs</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {listing.condition && (
                    <div className="flex justify-between p-3 bg-muted/30 rounded-lg">
                      <span className="text-muted-foreground">Condition</span>
                      <span className="font-medium">{listing.condition}</span>
                    </div>
                  )}
                  {listing.brand && (
                    <div className="flex justify-between p-3 bg-muted/30 rounded-lg">
                      <span className="text-muted-foreground">Brand</span>
                      <span className="font-medium">{listing.brand}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Price and Contact */}
          <div className="space-y-6">
            <div className="bg-card rounded-xl border shadow-sm p-6 sticky top-24">
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-1">Price</p>
                <p className="text-3xl font-bold text-primary">{formatPrice(listing.price, listing.currency)}</p>
              </div>

              <div className="space-y-3">
                <Button size="lg" className="w-full gap-2 text-lg font-semibold">
                  <Phone className="h-5 w-5" /> Show Number
                </Button>
                <Button size="lg" variant="secondary" className="w-full gap-2 text-lg font-semibold">
                  <MessageCircle className="h-5 w-5" /> Chat
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-xl text-gray-500">
                    {listing.sellerName[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold">{listing.sellerName}</p>
                    <p className="text-xs text-muted-foreground">Member since {new Date(listing.createdAt).getFullYear()}</p>
                  </div>
                </div>
                <Link href="/seller/1">
                  <a className="p-0 h-auto text-primary hover:underline inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">View all ads from this seller</a>
                </Link>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-100 dark:border-blue-800">
              <div className="flex gap-3">
                <ShieldCheck className="h-6 w-6 text-blue-600 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 text-sm mb-1">Safety Tips</h4>
                  <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1 list-disc pl-4">
                    <li>Meet in a public place</li>
                    <li>Check the item before paying</li>
                    <li>Don't pay in advance</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
