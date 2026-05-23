import { motion } from "framer-motion";
import { Building2, Sparkles, Trash2, Wind, Droplets, ScanLine } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Daily Office Cleaning",
    desc: "Comprehensive daily cleaning routines keeping your workspace pristine from desks to communal areas.",
    accent: "bg-primary/10 text-primary",
  },
  {
    icon: Sparkles,
    title: "Deep Clean & Sanitise",
    desc: "Thorough deep-clean sessions targeting every corner, surface, and high-touch point in your office.",
    accent: "bg-accent/20 text-secondary",
  },
  {
    icon: Wind,
    title: "Air & Ventilation",
    desc: "Air duct cleaning and ventilation maintenance to ensure a fresh, healthy breathing environment.",
    accent: "bg-primary/10 text-primary",
  },
  {
    icon: Droplets,
    title: "Window & Glass",
    desc: "Streak-free window and glass cleaning for a bright, professional appearance inside and out.",
    accent: "bg-accent/20 text-secondary",
  },
  {
    icon: Trash2,
    title: "Waste Management",
    desc: "Responsible waste removal and recycling management aligned with environmental best practices.",
    accent: "bg-primary/10 text-primary",
  },
  {
    icon: ScanLine,
    title: "End-of-Tenancy",
    desc: "Complete end-of-tenancy cleans to ensure you leave — or receive — premises in perfect condition.",
    accent: "bg-accent/20 text-secondary",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left sticky header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-32 lg:w-80 flex-shrink-0"
          >
            <span className="text-sm font-bold uppercase tracking-widest text-primary block mb-3">What We Do</span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-heading leading-tight mb-5">
              Cleaning
              <span className="block text-primary">Services</span>
              Tailored to You
            </h2>
            <p className="text-base text-foreground/70 leading-relaxed mb-8">
              From daily maintenance to specialist deep cleans, our certified professionals deliver consistent, reliable results across all office environments.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold rounded-full px-8 py-4 hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
            >
              Book a Service
            </a>
          </motion.div>

          {/* Right grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                viewport={{ once: true }}
                className="group bg-white border border-border/40 rounded-3xl p-7 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className={`w-12 h-12 rounded-2xl ${s.accent} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-heading mb-2">{s.title}</h3>
                <p className="text-sm text-foreground/65 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
