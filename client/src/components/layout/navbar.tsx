import { Link } from "wouter";
import { Search, User, PlusCircle, Menu, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background shadow-sm">
      <div className="container mx-auto flex h-16 items-center px-4">
        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="mr-2 md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <nav className="grid gap-6 text-lg font-medium">
              <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
                <span className="text-primary font-bold text-2xl">Ouedkniss</span>
              </Link>
              <Link href="/" className="hover:text-primary">Home</Link>
              <Link href="/search?category=vehicles" className="hover:text-primary">Vehicles</Link>
              <Link href="/search?category=real-estate" className="hover:text-primary">Real Estate</Link>
              <Link href="/search?category=phones" className="hover:text-primary">Phones</Link>
              <Link href="/search?category=computers" className="hover:text-primary">Computers</Link>
            </nav>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="hidden font-bold text-2xl text-primary md:inline-block">Ouedkniss</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 md:flex md:items-center md:gap-2 max-w-2xl mr-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for cars, phones, apartments..."
              className="w-full bg-muted pl-8 md:w-full focus-visible:ring-primary"
            />
          </div>
          <Button className="hidden md:flex bg-primary hover:bg-primary/90">Search</Button>
        </div>

        {/* Right Actions */}
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
             <Link href="/favorites">
              <Button variant="ghost" size="icon" className="hidden sm:flex text-muted-foreground hover:text-primary">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Favorites</span>
              </Button>
            </Link>
            
            <Button variant="ghost" size="sm" className="hidden md:flex gap-2">
              <User className="h-4 w-4" />
              <span>Login</span>
            </Button>
            
            <Link href="/add-listing">
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-white gap-2 font-semibold">
                <PlusCircle className="h-4 w-4" />
                <span className="hidden sm:inline">Place Ad</span>
              </Button>
            </Link>
          </nav>
        </div>
      </div>
      
      {/* Secondary Nav (Categories) */}
      <div className="hidden md:block border-t bg-muted/20">
        <div className="container mx-auto flex items-center gap-6 px-4 py-2 text-sm font-medium text-muted-foreground overflow-x-auto">
          <Link href="/search?category=automobiles" className="hover:text-primary whitespace-nowrap">Automobiles</Link>
          <Link href="/search?category=real-estate" className="hover:text-primary whitespace-nowrap">Real Estate</Link>
          <Link href="/search?category=electronics" className="hover:text-primary whitespace-nowrap">Electronics</Link>
          <Link href="/search?category=home-garden" className="hover:text-primary whitespace-nowrap">Home & Garden</Link>
          <Link href="/search?category=clothing" className="hover:text-primary whitespace-nowrap">Clothing</Link>
          <Link href="/search?category=jobs" className="hover:text-primary whitespace-nowrap">Jobs</Link>
          <Link href="/search?category=services" className="hover:text-primary whitespace-nowrap">Services</Link>
        </div>
      </div>
    </header>
  );
}
