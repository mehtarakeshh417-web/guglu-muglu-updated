import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Instagram, Facebook, Twitter, Heart } from "lucide-react";
import logo from "@/assets/logo.png";

export function SiteFooter() {
  return (
    <footer className="relative bg-secondary/40 mt-32 pt-20 pb-8 overflow-hidden">
      <motion.div
        className="absolute -top-20 -left-20 w-96 h-96 bg-primary/10 animate-blob"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-20 -right-20 w-96 h-96 bg-accent/30 animate-blob"
        animate={{ scale: [1.1, 1, 1.1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-6 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <img src={logo} alt="Guglu Muglu" className="h-16 w-auto mb-4" />
          <p className="text-muted-foreground max-w-sm leading-relaxed">
            Sweetly crafted clothing for the tiniest trendsetters. Made with love, designed for play.
          </p>
          <div className="flex gap-3 mt-6">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ y: -4, scale: 1.1 }}
                className="h-10 w-10 rounded-full bg-background flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold text-lg mb-4">Shop</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/shop" className="hover:text-primary">All Products</Link></li>
            <li><Link to="/collections" className="hover:text-primary">Collections</Link></li>
            <li><Link to="/lookbook" className="hover:text-primary">Lookbook</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold text-lg mb-4">Company</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li><a href="#" className="hover:text-primary">Shipping</a></li>
          </ul>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 mt-16 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Guglu Muglu. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          Made with <Heart className="h-4 w-4 fill-primary text-primary animate-pulse" /> for little ones
        </p>
      </div>
    </footer>
  );
}
