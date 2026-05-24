import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, Sparkles, Heart, Truck, Leaf, Star } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import flatlay from "@/assets/collection-flatlay.jpg";
import catBaby from "@/assets/cat-baby.jpg";
import catGirls from "@/assets/cat-girls.jpg";
import catBoys from "@/assets/cat-boys.jpg";
import catToddler from "@/assets/cat-toddler.jpg";
import { Marquee } from "@/components/Marquee";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guglu Muglu — Sweet Clothing for Little Ones" },
      { name: "description", content: "Joyful, organic kids clothing handcrafted for babies, toddlers, girls and boys. Free shipping over ₹999." },
    ],
  }),
  component: Home,
});

function Home() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 20]);

  return (
    <div>
      {/* HERO */}
      <section ref={ref} className="relative overflow-hidden bg-soft pt-12 pb-32">
        <motion.div
          style={{ y: y2 }}
          className="absolute top-20 right-10 w-72 h-72 bg-primary/20 animate-blob blur-2xl"
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute bottom-10 left-10 w-96 h-96 bg-accent/40 animate-blob blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border shadow-sm mb-6"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">New Spring Collection is here</span>
            </motion.div>

            <h1 className="font-display font-black text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tighter">
              {"Tiny styles,".split("").map((c, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.03 }}
                  className="inline-block"
                >
                  {c === " " ? "\u00A0" : c}
                </motion.span>
              ))}
              <br />
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, type: "spring" }}
                className="shimmer-text italic"
              >
                big smiles.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-6 text-lg text-muted-foreground max-w-md leading-relaxed"
            >
              Sweetly crafted clothing made for play, made for cuddles, made for the tiniest trendsetters in your life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                to="/shop"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold shadow-soft hover:shadow-pop transition-all hover:-translate-y-0.5"
              >
                <span>Shop the collection</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/lookbook"
                className="inline-flex items-center gap-2 px-8 py-4 bg-background border border-border rounded-full font-semibold hover:bg-secondary transition-colors"
              >
                View Lookbook
              </Link>
            </motion.div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[hero1, hero3, catGirls].map((src, i) => (
                  <motion.img
                    key={i}
                    src={src}
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-background object-cover"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.6 + i * 0.1 }}
                  />
                ))}
              </div>
              <div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">10,000+ happy little ones</p>
              </div>
            </div>
          </div>

          {/* Hero image collage */}
          <div className="relative h-[600px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -6 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              style={{ rotate }}
              className="absolute top-0 left-0 w-3/5 h-[420px] rounded-3xl overflow-hidden shadow-pop"
            >
              <img src={hero1} alt="Girl in coral dress" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 12 }}
              animate={{ opacity: 1, scale: 1, rotate: 6 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute bottom-0 right-0 w-3/5 h-[360px] rounded-3xl overflow-hidden shadow-pop animate-float-y"
            >
              <img src={hero2} alt="Boy jumping" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 1, rotate: 12 }}
              transition={{ delay: 1, type: "spring" }}
              className="absolute top-1/3 right-8 px-5 py-3 bg-background rounded-2xl shadow-soft animate-wiggle"
            >
              <p className="font-display font-bold text-2xl text-primary">50% OFF</p>
              <p className="text-xs text-muted-foreground">First order</p>
            </motion.div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* CATEGORIES */}
      <section className="py-24 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-3">Shop by age</p>
          <h2 className="font-display font-black text-5xl md:text-6xl">Made for every <em className="text-gradient not-italic">milestone</em></h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { img: catBaby, label: "Babies", desc: "0 – 12 months", to: "/collections" },
            { img: catToddler, label: "Toddlers", desc: "1 – 3 years", to: "/collections" },
            { img: catGirls, label: "Girls", desc: "3 – 10 years", to: "/collections" },
            { img: catBoys, label: "Boys", desc: "3 – 10 years", to: "/collections" },
          ].map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl overflow-hidden bg-secondary cursor-pointer"
            >
              <Link to={c.to}>
                <div className="aspect-[3/4] overflow-hidden">
                  <motion.img
                    src={c.img}
                    alt={c.label}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                  <h3 className="text-white font-display font-bold text-3xl">{c.label}</h3>
                  <p className="text-white/80 text-sm">{c.desc}</p>
                </div>
                <motion.div
                  className="absolute top-4 right-4 h-10 w-10 rounded-full bg-background flex items-center justify-center opacity-0 group-hover:opacity-100"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                >
                  <ArrowRight className="h-4 w-4 text-primary" />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SPLIT FEATURE */}
      <section className="relative py-24 bg-secondary/40 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[5/6] rounded-[3rem] overflow-hidden shadow-pop">
              <img src={flatlay} alt="Collection flatlay" loading="lazy" className="w-full h-full object-cover" />
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-8 -right-8 h-32 w-32 bg-primary rounded-full flex items-center justify-center text-primary-foreground"
            >
              <div className="text-center">
                <p className="font-display font-bold text-xl leading-none">NEW</p>
                <p className="text-xs">drop</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-medium mb-3">The Guglu promise</p>
            <h2 className="font-display font-black text-5xl md:text-6xl leading-tight">
              Soft on skin. <br />
              <em className="text-gradient not-italic">Bold on style.</em>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Every Guglu Muglu piece is made from GOTS-certified organic cotton, hand-finished by skilled artisans, and tested by the toughest critics — real kids on real adventures.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {[
                { Icon: Leaf, t: "100% Organic", d: "GOTS certified cotton" },
                { Icon: Heart, t: "Handcrafted", d: "Made by artisan partners" },
                { Icon: Truck, t: "Free Shipping", d: "On orders over ₹999" },
                { Icon: Sparkles, t: "Easy Returns", d: "30-day no questions" },
              ].map(({ Icon, t, d }, i) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-3"
                >
                  <div className="h-11 w-11 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-bold">{t}</p>
                    <p className="text-sm text-muted-foreground">{d}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[3rem] overflow-hidden bg-primary text-primary-foreground p-12 md:p-20 text-center shadow-pop"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -top-20 -right-20 w-96 h-96 bg-white/10 rounded-full"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -bottom-20 -left-20 w-96 h-96 bg-white/10 rounded-full"
          />
          <div className="relative">
            <h2 className="font-display font-black text-5xl md:text-7xl leading-tight">
              Join the <em className="italic">Guglu</em> family
            </h2>
            <p className="mt-6 text-lg max-w-xl mx-auto opacity-90">
              Get 15% off your first order plus exclusive access to new drops, styling tips, and stories from our little models.
            </p>
            <form className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-6 py-4 rounded-full bg-white/15 backdrop-blur border border-white/30 placeholder:text-white/60 text-white outline-none focus:bg-white/25"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-background text-primary rounded-full font-semibold"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
