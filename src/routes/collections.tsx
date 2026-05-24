import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import catBaby from "@/assets/cat-baby.jpg";
import catGirls from "@/assets/cat-girls.jpg";
import catBoys from "@/assets/cat-boys.jpg";
import catToddler from "@/assets/cat-toddler.jpg";
import flatlay from "@/assets/collection-flatlay.jpg";
import hero3 from "@/assets/hero-3.jpg";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — Guglu Muglu" },
      { name: "description", content: "Curated kids fashion collections — Spring Bloom, Sunshine, Cozy Knits, and more." },
    ],
  }),
  component: Collections,
});

const collections = [
  { name: "Spring Bloom", count: 24, img: hero3, hue: "bg-accent" },
  { name: "Cozy Knits", count: 18, img: flatlay, hue: "bg-secondary" },
  { name: "Little Princess", count: 32, img: catGirls, hue: "bg-blush" },
  { name: "Mini Explorer", count: 21, img: catBoys, hue: "bg-cream" },
  { name: "Newborn Essentials", count: 16, img: catBaby, hue: "bg-secondary" },
  { name: "Toddler Tales", count: 28, img: catToddler, hue: "bg-accent" },
];

function Collections() {
  return (
    <div>
      <section className="pt-20 pb-12 mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-primary font-medium mb-3">Curated edits</p>
          <h1 className="font-display font-black text-6xl md:text-7xl tracking-tighter max-w-3xl">
            Six little <em className="text-gradient not-italic">worlds</em> of wonder
          </h1>
        </motion.div>
      </section>

      <section className="pb-32 mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-8">
        {collections.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 2) * 0.15 }}
            whileHover={{ y: -10 }}
            className={`group relative rounded-[2.5rem] overflow-hidden ${c.hue} p-8 min-h-[480px] flex flex-col justify-between cursor-pointer shadow-soft hover:shadow-pop transition-shadow`}
          >
            <div className="relative z-10 flex items-start justify-between">
              <div>
                <p className="text-sm font-medium opacity-70">{c.count} pieces</p>
                <h2 className="font-display font-black text-4xl md:text-5xl mt-2">{c.name}</h2>
              </div>
              <motion.div
                whileHover={{ rotate: 45 }}
                className="h-14 w-14 rounded-full bg-foreground text-background flex items-center justify-center"
              >
                <ArrowUpRight className="h-6 w-6" />
              </motion.div>
            </div>
            <motion.div
              className="absolute -bottom-12 -right-8 w-3/4 aspect-square rounded-[2rem] overflow-hidden shadow-pop"
              whileHover={{ scale: 1.05, rotate: -3 }}
              transition={{ duration: 0.4 }}
            >
              <img src={c.img} alt={c.name} loading="lazy" className="w-full h-full object-cover" />
            </motion.div>
            <Link to="/shop" className="relative z-10 inline-flex items-center gap-2 text-sm font-semibold w-fit">
              Explore collection →
            </Link>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
