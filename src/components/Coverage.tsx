import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";

const areas = [
  "Wapping",
  "East Smithfield",
  "St. George in the East",
  "Tower Hamlets",
  "Kindersley House",
  "Pinchin Street",
  "Shadwell",
  "Whitechapel",
  "Aldgate",
  "Bermondsey",
  "Stepney",
  "Bethnal Green",
];

export default function Coverage() {
  return (
    <section id="coverage" className="py-28 bg-warm-bg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-bold uppercase tracking-widest text-primary block mb-3">Service Areas</span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-heading leading-tight mb-6">
              Based in
              <span className="block text-primary">East London</span>
              Covering Greater London
            </h2>
            <p className="text-base text-foreground/70 leading-relaxed mb-8">
              Our headquarters at Kindersley House, Pinchin Street, Wapping allows us to serve businesses across East London and the broader Greater London area with fast response times and local expertise.
            </p>

            <div className="flex items-start gap-3 p-5 bg-white rounded-2xl border border-border/40 shadow-sm mb-8">
              <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-bold text-heading">Primary Base</p>
                <p className="text-sm text-foreground/65">Kindersley House, Pinchin Street, East Smithfield, London E1 1RR</p>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold rounded-full px-8 py-4 hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
            >
              Check Your Area
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {/* Glassmorphism coverage card */}
            <div className="relative rounded-3xl overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80')` }}
              />
              <div className="absolute inset-0 bg-secondary/70" />
              <div className="relative z-10 p-8">
                <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-5">Areas We Serve</p>
                <div className="grid grid-cols-2 gap-3">
                  {areas.map((area, i) => (
                    <motion.div
                      key={area}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-3 py-2.5"
                    >
                      <MapPin className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                      <span className="text-white text-xs font-semibold">{area}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
