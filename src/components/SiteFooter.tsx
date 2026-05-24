import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Instagram, Facebook, Heart } from "lucide-react";
import logo from "@/assets/logo.png";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.191 5.076 4.483.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.134 1.585 5.937L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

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
            <motion.a
              href="https://www.facebook.com/share/17jad7ztDy/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.1 }}
              className="h-10 w-10 rounded-full bg-background flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Facebook className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="https://www.instagram.com/guglumuglufzr/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.1 }}
              className="h-10 w-10 rounded-full bg-background flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="https://wa.me/919915701762"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.1 }}
              className="h-10 w-10 rounded-full bg-background flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </motion.a>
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
