import { Car, Home, Smartphone, Laptop, Shirt, Briefcase, Wrench, ShoppingBag } from "lucide-react";
import { Link } from "wouter";

const categories = [
  { name: "Vehicles", icon: Car, color: "bg-blue-100 text-blue-600", href: "/search?category=vehicles" },
  { name: "Real Estate", icon: Home, color: "bg-green-100 text-green-600", href: "/search?category=real-estate" },
  { name: "Phones", icon: Smartphone, color: "bg-purple-100 text-purple-600", href: "/search?category=phones" },
  { name: "Computing", icon: Laptop, color: "bg-indigo-100 text-indigo-600", href: "/search?category=computing" },
  { name: "Clothing", icon: Shirt, color: "bg-pink-100 text-pink-600", href: "/search?category=clothing" },
  { name: "Jobs", icon: Briefcase, color: "bg-orange-100 text-orange-600", href: "/search?category=jobs" },
  { name: "Services", icon: Wrench, color: "bg-slate-100 text-slate-600", href: "/search?category=services" },
  { name: "Market", icon: ShoppingBag, color: "bg-red-100 text-red-600", href: "/search?category=market" },
];

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-4 md:grid-cols-8 gap-4 my-8">
      {categories.map((cat) => (
        <Link key={cat.name} href={cat.href} className="flex flex-col items-center gap-2 group cursor-pointer">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:-translate-y-1 group-hover:shadow-md ${cat.color}`}>
            <cat.icon className="h-7 w-7" />
          </div>
          <span className="text-xs font-medium text-center group-hover:text-primary">{cat.name}</span>
        </Link>
      ))}
    </div>
  );
}
