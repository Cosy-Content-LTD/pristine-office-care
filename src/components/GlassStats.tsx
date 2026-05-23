import { motion } from "framer-motion";

const stats = [
  { value: "10+", label: "Years in Service", sub: "Trusted since day one" },
  { value: "500+", label: "Offices Cleaned", sub: "Across Greater London" },
  { value: "100%", label: "Insured & Certified", sub: "Full liability cover" },
  { value: "24/7", label: "Support Available", sub: "Always here for you" },
];

export default function GlassStats() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Full-bleed background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1600&q=80')` }}
      />
      <div className="absolute inset-0 bg-primary/85 backdrop-blur-sm" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-accent/90 block mb-3">Our Numbers</span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white leading-tight">
            Proven Performance.
            <span className="block text-accent">Real Results.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-xl border border-white/25 rounded-3xl p-8 text-center hover:bg-white/20 hover:-translate-y-1 transition-all duration-400 shadow-xl"
            >
              <p className="font-display text-5xl sm:text-6xl font-black text-accent mb-2 leading-none">{s.value}</p>
              <p className="text-white font-bold text-base mb-1">{s.label}</p>
              <p className="text-white/60 text-xs">{s.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
