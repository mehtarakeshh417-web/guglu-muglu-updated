import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import look1 from "@/assets/look-1.jpg";
import look2 from "@/assets/look-2.jpg";
import look3 from "@/assets/look-3.jpg";
import look4 from "@/assets/look-4.jpg";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

export const Route = createFileRoute("/lookbook")({
  head: () => ({
    meta: [
      { title: "Lookbook — Guglu Muglu" },
      { name: "description", content: "Spring/Summer lookbook featuring our latest kids fashion editorials." },
    ],
  }),
  component: Lookbook,
});

const looks = [
  { img: look1, title: "Field of Dreams", tag: "Spring '26", size: "tall" },
  { img: look2, title: "Rainy Day Glow", tag: "Outerwear", size: "tall" },
  { img: hero1, title: "Twirl & Spin", tag: "Party Dresses", size: "square" },
  { img: look3, title: "Window Read", tag: "Knitwear", size: "tall" },
  { img: hero2, title: "Mid-air Magic", tag: "Playwear", size: "tall" },
  { img: look4, title: "Two to Tango", tag: "Editorial", size: "wide" },
  { img: hero3, title: "Sister Sweet", tag: "Coordinates", size: "square" },
];

function Lookbook() {
  return (
    <div>
      <section className="pt-20 pb-16 mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="text-primary font-medium mb-3">SS '26 Lookbook</p>
          <h1 className="font-display font-black text-6xl md:text-8xl tracking-tighter leading-[0.95]">
            Made for <em className="text-gradient not-italic italic">moments</em>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            From first steps to forever memories — captured in our latest seasonal edit.
          </p>
        </motion.div>
      </section>

      <section className="pb-32 mx-auto max-w-7xl px-6">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {looks.map((l, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: (i % 3) * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="break-inside-avoid relative group rounded-3xl overflow-hidden bg-secondary shadow-soft cursor-pointer"
            >
              <img
                src={l.img}
                alt={l.title}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${l.size === "tall" ? "aspect-[4/5]" : l.size === "wide" ? "aspect-[4/3]" : "aspect-square"}`}
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-xs uppercase tracking-widest opacity-80">{l.tag}</p>
                <p className="font-display font-bold text-2xl mt-1">{l.title}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>
    </div>
  );
}
