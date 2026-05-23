import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const bullets = ["Fully insured professionals", "10+ years experience", "Same-day quotes"];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1600&q=80')` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/92 via-secondary/75 to-secondary/20" />
      {/* Accent swoosh */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-32 pb-24">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-accent">London&apos;s Office Cleaning Specialists</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6"
          >
            Immaculate
            <span className="block text-accent">Offices.</span>
            <span className="block">Every Single Day.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/80 font-medium leading-relaxed mb-8 max-w-xl"
          >
            Pristine Office Care delivers professional cleaning services across Wapping and the London Borough of Tower Hamlets. Certified teams, flexible schedules, and spotless results — guaranteed.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 mb-10"
          >
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm font-semibold text-white/90">
                <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                {b}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              asChild
              size="lg"
              className="rounded-full px-10 py-6 bg-accent text-secondary font-black text-base shadow-2xl hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <a href="#contact">
                Get a Free Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-10 py-6 border-white/40 text-white bg-white/10 backdrop-blur-sm font-bold text-base hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <a href="tel:0234567891">
                <Phone className="mr-2 w-5 h-5" />
                0234 567 891
              </a>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Floating card */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 z-10"
      >
        <div className="bg-white/15 backdrop-blur-xl border border-white/30 rounded-3xl p-6 w-72 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80"
            alt="Professional office cleaning"
            loading="lazy"
            className="w-full aspect-[4/3] object-cover rounded-2xl mb-4"
          />
          <p className="text-white font-bold text-sm mb-1">Spotless Workspaces</p>
          <p className="text-white/70 text-xs">We clean so your team can focus on what matters most.</p>
          <div className="mt-4 flex items-center gap-2">
            <div className="flex -space-x-2">
              {["#00696D","#FEBB0C","#1B1C1C"].map((c, i) => (
                <div key={i} className="w-7 h-7 rounded-full border-2 border-white/60" style={{ backgroundColor: c }} />
              ))}
            </div>
            <span className="text-white/80 text-xs font-semibold">100+ happy clients</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
