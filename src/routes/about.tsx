import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Heart, Leaf, Users, Award } from "lucide-react";
import store from "@/assets/about-store.jpg";
import hero3 from "@/assets/hero-3.jpg";
import flatlay from "@/assets/collection-flatlay.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Guglu Muglu" },
      { name: "description", content: "Born from love for the littlest ones, Guglu Muglu crafts joyful kids clothing with care." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <section className="pt-20 pb-16 mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-primary font-medium mb-3">Our story</p>
          <h1 className="font-display font-black text-6xl md:text-7xl tracking-tighter leading-[0.95]">
            A little <em className="text-gradient not-italic">love letter</em> to childhood
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Founded in 2022 by Chahat Narula, Guglu Muglu was born from a simple dream — to create stylish, comfortable, and joyful clothing for little ones.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            At Guglu Muglu, we believe childhood is magical, full of colors, laughter, and endless adventures. Every outfit we design is made with love, keeping in mind the comfort of kids and the trust of parents.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-pop">
            <img src={store} alt="Our store" className="w-full h-full object-cover" />
          </div>
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-8 -left-8 bg-background rounded-3xl p-6 shadow-pop max-w-[200px]"
          >
            <p className="font-display font-black text-4xl text-primary">5K+</p>
            <p className="text-sm text-muted-foreground mt-1">Families dressed in Guglu</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Values */}
      <section className="py-24 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-5xl md:text-6xl text-center max-w-3xl mx-auto"
          >
            What we <em className="text-gradient not-italic">stand</em> for
          </motion.h2>
          <div className="mt-16 grid md:grid-cols-4 gap-6">
            {[
              { Icon: Leaf, t: "Sustainable", d: "Organic fabrics & low-impact dyes" },
              { Icon: Heart, t: "Made with Love", d: "Hand-finished by artisan partners" },
              { Icon: Users, t: "Fair Wages", d: "Every maker is paid fairly" },
              { Icon: Award, t: "Award-winning", d: "Best Kids Brand 2024" },
            ].map(({ Icon, t, d }, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-background rounded-3xl p-8 shadow-soft"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4"
                >
                  <Icon className="h-6 w-6 text-primary" />
                </motion.div>
                <h3 className="font-display font-bold text-2xl">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity:  0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-secondary/40 rounded-[2.5rem] p-10"
        >
          <h2 className="font-display font-black text-4xl md:text-5xl mb-6">
            Vision <em className="text-gradient not-italic">Statement</em>
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
            To become a trusted and loved kids wear brand that brings happiness, comfort, and confidence to every child through stylish, high-quality, and thoughtfully designed clothing.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="bg-secondary/40 rounded-[2.5rem] p-10"
        >
          <h2 className="font-display font-black text-4xl md:text-5xl mb-6">
            Mission <em className="text-gradient not-italic">Statement</em>
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
            At Guglu Muglu, our mission is to create comfortable, trendy, and premium-quality kids wear that celebrates the joy of childhood. We are committed to combining soft fabrics, playful designs, and excellent craftsmanship to ensure every child feels happy, confident, and free to explore their world with comfort and style.
          </p>
        </motion.div>
      </section>

      {/* Image strip */}
      <section className="py-24 mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-8 items-center">
        <motion.img
          src={hero3}
          alt="Kids"
          loading="lazy"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-[3rem] shadow-pop aspect-[4/5] object-cover"
        />
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="font-display font-black text-5xl">From our hands to <em className="text-gradient not-italic">theirs</em></h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            Each Guglu Muglu piece passes through 14 pairs of skilled hands before reaching your doorstep. From the cotton fields of Gujarat to our studio in Bangalore, every step is intentional, every stitch is love.
          </p>
          <img src={flatlay} alt="Collection" loading="lazy" className="mt-8 rounded-3xl shadow-soft aspect-video object-cover" />
          <Link to="/shop" className="mt-8 inline-flex px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold shadow-soft hover:shadow-pop hover:-translate-y-0.5 transition-all">
            Shop the collection
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
