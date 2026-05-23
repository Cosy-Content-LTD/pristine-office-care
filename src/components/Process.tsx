import { motion } from "framer-motion";
import { ClipboardList, Search, CalendarCheck, Sparkles, RotateCcw } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Request a Quote",
    desc: "Fill in our quick form or call us. We gather details about your office size and cleaning needs.",
  },
  {
    number: "02",
    icon: Search,
    title: "Site Assessment",
    desc: "Our team visits your premises to conduct a thorough walkthrough and create a tailored cleaning plan.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Schedule & Agree",
    desc: "We agree on a schedule that works for your business — no disruption to your working day.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "We Get to Work",
    desc: "Our certified cleaners arrive on time, fully equipped, and deliver an immaculate result every time.",
  },
  {
    number: "05",
    icon: RotateCcw,
    title: "Review & Refine",
    desc: "We follow up after every clean to ensure your complete satisfaction and adjust as your needs evolve.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-primary block mb-3">How It Works</span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-heading leading-tight">
            Simple. Seamless.
            <span className="block text-primary">Spotless.</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-400 shadow-sm group-hover:shadow-xl group-hover:scale-110">
                    <step.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-secondary text-xs font-black flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-heading mb-2">{step.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Image break */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 rounded-[2rem] overflow-hidden relative aspect-video shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1563453392212-326f5e854473?w=1200&q=80"
            alt="Cleaning team in action"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/70 to-secondary/20 flex items-center">
            <div className="max-w-lg px-12">
              <p className="font-display text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
                Ready for a Cleaner,
                <span className="text-accent block">Fresher Workplace?</span>
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-accent text-secondary font-black rounded-full px-8 py-4 hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl"
              >
                Get Started Today
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
