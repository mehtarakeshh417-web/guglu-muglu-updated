import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Heart, ShoppingBag } from "lucide-react";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Guglu Muglu" },
      { name: "description", content: "Browse our complete collection of organic kids clothing — dresses, knitwear, rompers and more." },
    ],
  }),
  component: Shop,
});

const products = [
  { id: 1, name: "Coral Tulle Dress", price: "₹1,899", tag: "Bestseller", img: p1 },
  { id: 2, name: "Cloud Knit Cardigan", price: "₹2,299", tag: "New", img: p2 },
  { id: 3, name: "Bow Detail Romper", price: "₹1,499", img: p3 },
  { id: 4, name: "Cherry Hoodie", price: "₹1,799", tag: "Trending", img: p4 },
  { id: 5, name: "Tiny Walker Shoes", price: "₹999", img: p5 },
  { id: 6, name: "Sweet Stripes Pajama", price: "₹1,599", img: p6 },
  { id: 7, name: "Coral Tulle Dress", price: "₹1,899", img: p1 },
  { id: 8, name: "Cloud Knit Cardigan", price: "₹2,299", img: p2 },
];

const filters = ["All", "Dresses", "Knitwear", "Rompers", "Hoodies", "Shoes", "Sleepwear"];

function Shop() {
  return (
    <div className="bg-soft">
      <section className="pt-20 pb-12 mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-primary font-medium mb-3">All products</p>
          <h1 className="font-display font-black text-6xl md:text-7xl tracking-tighter">
            Shop the <em className="text-gradient not-italic">whole</em> closet
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl">
            From first cuddles to first day of school — find every little outfit your little one needs.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((f, i) => (
            <motion.button
              key={f}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -2 }}
              className={`px-5 py-2.5 rounded-full text-sm font-medium border ${i === 0 ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:bg-secondary"}`}
            >
              {f}
            </motion.button>
          ))}
        </div>
      </section>

      <section className="pb-32 mx-auto max-w-7xl px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <motion.article
              key={`${p.id}-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-secondary">
                <motion.img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
                {p.tag && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                    {p.tag}
                  </span>
                )}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-4 right-4 h-10 w-10 rounded-full bg-background/90 backdrop-blur flex items-center justify-center hover:bg-primary hover:text-primary-foreground"
                  aria-label="wishlist"
                >
                  <Heart className="h-4 w-4" />
                </motion.button>
                <motion.button
                  initial={{ y: 60, opacity: 0 }}
                  whileHover={{ scale: 1.02 }}
                  className="absolute bottom-4 left-4 right-4 py-3 bg-background text-foreground rounded-full font-semibold flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300"
                >
                  <ShoppingBag className="h-4 w-4" /> Add to bag
                </motion.button>
              </div>
              <div className="mt-4 flex items-start justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg">{p.name}</h3>
                  <p className="text-muted-foreground text-sm">Sizes 0M – 10Y</p>
                </div>
                <p className="font-display font-bold text-primary">{p.price}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
