import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Process", href: "#process" },
    { label: "Coverage", href: "#coverage" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between h-18 py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <span className="text-sm font-black uppercase tracking-tight text-white block">Pristine</span>
            <span className="text-xs font-semibold text-primary uppercase tracking-widest block">Office Care</span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-sm font-semibold text-white/80 hover:text-white transition-colors duration-300 relative after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:0234567891" className="flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white transition-colors">
            <Phone className="w-4 h-4" />
            0234 567 891
          </a>
          <Button
            asChild
            className="rounded-full px-6 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <a href="#contact">Request Quote</a>
          </Button>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 rounded-xl border border-white/20 text-white hover:text-primary transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-background/98 backdrop-blur-md border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-semibold text-white/80 hover:text-white transition-colors py-1"
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-2 border-t border-white/10 flex flex-col gap-3">
                <a href="tel:0234567891" className="flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                  0234 567 891
                </a>
                <Button asChild className="rounded-full bg-primary text-primary-foreground font-bold">
                  <a href="#contact" onClick={() => setOpen(false)}>Request Quote</a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
