import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Menu, X, ShoppingBag, Heart } from "lucide-react";
import logo from "@/assets/logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/lookbook", label: "Lookbook" },
  { to: "/about", label: "Our Story" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/50"
    >
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 group">
          <motion.img
            src={logo}
            alt="Guglu Muglu"
            className="h-12 w-auto"
            whileHover={{ rotate: [-2, 2, -2, 0], scale: 1.05 }}
            transition={{ duration: 0.5 }}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors group"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <motion.span
                    className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-gradient-coral rounded-full origin-left"
                    style={{ background: "var(--gradient-coral)" }}
                    initial={false}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </>
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1, rotate: -10 }}
            whileTap={{ scale: 0.9 }}
            className="hidden md:flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5 text-primary" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            className="relative h-10 w-10 flex items-center justify-center rounded-full hover:bg-secondary"
            aria-label="Bag"
          >
            <ShoppingBag className="h-5 w-5 text-primary" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">3</span>
          </motion.button>
          <button
            className="lg:hidden h-10 w-10 flex items-center justify-center rounded-full hover:bg-secondary"
            onClick={() => setOpen((s) => !s)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-border"
          >
            <div className="px-6 py-4 flex flex-col gap-1 bg-background">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-xl text-foreground/80 hover:bg-secondary hover:text-primary font-medium"
                  activeProps={{ className: "bg-secondary text-primary" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
