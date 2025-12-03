import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Heart } from "lucide-react";
import { Link } from "wouter";

interface ListingProps {
  id: string;
  title: string;
  price: string;
  location: string;
  date: string;
  image: string;
  category: string;
  isFeatured?: boolean;
}

export function ListingCard({ id, title, price, location, date, image, category, isFeatured }: ListingProps) {
  return (
    <Link href={`/listing/${id}`}>
      <Card className="group overflow-hidden cursor-pointer border-none shadow-sm hover:shadow-md transition-shadow bg-card h-full flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={image}
            alt={title}
            className="object-cover w-full h-full transition-transform group-hover:scale-105 duration-300"
          />
          {isFeatured && (
            <Badge className="absolute top-2 left-2 bg-accent text-white border-none shadow-sm">
              Featured
            </Badge>
          )}
          <button className="absolute top-2 right-2 p-1.5 rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors opacity-0 group-hover:opacity-100">
            <Heart className="h-4 w-4" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 pt-12 opacity-80 md:hidden">
            <span className="text-white font-bold">{price}</span>
          </div>
        </div>
        <CardContent className="p-3 flex-1 flex flex-col gap-1">
          <div className="flex justify-between items-start">
            <h3 className="font-medium text-base leading-tight line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
          </div>
          <p className="text-lg font-bold text-primary mt-1 hidden md:block">{price}</p>
          <p className="text-xs text-muted-foreground uppercase tracking-wide mt-auto pt-2">{category}</p>
        </CardContent>
        <CardFooter className="p-3 pt-0 text-xs text-muted-foreground flex justify-between items-center border-t border-border/50 mt-auto">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span className="truncate max-w-[100px]">{location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{date}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
