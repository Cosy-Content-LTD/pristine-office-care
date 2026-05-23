import { motion } from "framer-motion";
import { ShieldCheck, Award, Clock, Star, ThumbsUp } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "Fully Insured", sub: "Public liability covered" },
  { icon: Award, label: "Certified Pros", sub: "DBS-checked staff" },
  { icon: Clock, label: "10+ Years", sub: "Industry experience" },
  { icon: Star, label: "5-Star Rated", sub: "By London businesses" },
  { icon: ThumbsUp, label: "Guaranteed", sub: "Satisfaction promise" },
];

export default function TrustBar() {
  return (
    <section className="relative z-10 -mt-1 bg-background">
      {/* Glass trust strip */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 -mt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white/70 backdrop-blur-xl border border-border/40 rounded-3xl shadow-xl px-6 py-6"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {badges.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center gap-2 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <b.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-sm font-bold text-heading">{b.label}</p>
                  <p className="text-xs text-foreground/60">{b.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
