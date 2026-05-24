import { Star } from "lucide-react";

export function Marquee() {
  const items = ["New Arrivals", "Soft & Organic", "Free Shipping ₹999+", "Handcrafted", "Made with Love"];
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden bg-primary text-primary-foreground py-4 border-y border-rose/30">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {repeated.map((t, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-2xl font-semibold tracking-tight">
            {t}
            <Star className="h-5 w-5 fill-current" />
          </span>
        ))}
      </div>
    </div>
  );
}
