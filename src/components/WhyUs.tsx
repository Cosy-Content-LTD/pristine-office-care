import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const reasons = [
  "Vetted, DBS-checked and uniformed cleaning staff",
  "Fully insured with public liability cover",
  "Flexible scheduling — early mornings, evenings & weekends",
  "Eco-friendly, non-toxic cleaning products",
  "Dedicated account manager for your business",
  "Consistent teams so you always know who&apos;s in your building",
  "Regular quality audits and satisfaction reviews",
  "Emergency and reactive cleans available",
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-28 bg-section-alt relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1527515637347-bd4c43a67ca3?w=1200&q=80"
                alt="Professional cleaner at work"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 bg-accent rounded-3xl px-6 py-5 shadow-2xl"
            >
              <p className="text-secondary font-black text-4xl leading-none">10+</p>
              <p className="text-secondary/80 text-sm font-bold">Years of
Excellence</p>
            </motion.div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-bold uppercase tracking-widest text-primary block mb-3">Why Choose Us</span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-heading leading-tight mb-6">
              The Standard
              <span className="block text-primary">Your Office Deserves</span>
            </h2>
            <p className="text-base text-foreground/70 leading-relaxed mb-10">
              We don&apos;t just clean — we care. Every Pristine Office Care team member is trained, insured, and committed to maintaining an exceptional environment for your business.
            </p>

            <ul className="space-y-4">
              {reasons.map((r, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 text-sm font-medium text-foreground/80"
                  dangerouslySetInnerHTML={{ __html: `<span class="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center"><svg xmlns='http://www.w3.org/2000/svg' class='w-3 h-3 text-primary' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><polyline points='20 6 9 17 4 12'/></svg></span><span>${r}</span>` }}
                />
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
