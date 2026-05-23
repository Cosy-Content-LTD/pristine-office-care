import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What types of offices do you clean?",
    a: "We work with all types of commercial spaces — from small start-up offices to large corporate floors, co-working spaces, medical practices, and more across the London Borough of Tower Hamlets and beyond.",
  },
  {
    q: "Are your cleaners vetted and insured?",
    a: "Absolutely. Every member of our team is DBS-checked, fully trained, and uniformed. We hold full public liability insurance, giving you complete peace of mind.",
  },
  {
    q: "What hours can you clean?",
    a: "We are completely flexible. Many clients prefer early morning or evening cleans so there is no disruption. We also offer weekend cleans and reactive emergency services.",
  },
  {
    q: "Do you provide your own equipment and supplies?",
    a: "Yes — our teams arrive fully equipped with professional-grade, eco-friendly products and equipment. You do not need to supply a thing.",
  },
  {
    q: "How do I get a quote?",
    a: "Simply fill in our contact form below or call us on 0234 567 891. We will arrange a free site assessment and provide a tailored, no-obligation quote within 24 hours.",
  },
  {
    q: "Can I change or cancel my cleaning schedule?",
    a: "Yes. We understand business needs change. Just give us reasonable notice and we will adjust your schedule accordingly — no fuss, no penalty.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 bg-background">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-primary block mb-3">FAQ</span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-heading leading-tight">
            Questions &amp;
            <span className="block text-primary">Answers</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              viewport={{ once: true }}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                open === i ? "border-primary/40 shadow-md" : "border-border/40"
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-7 py-5 text-left hover:bg-muted/50 transition-colors duration-200"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-display font-bold text-heading text-base pr-4">{faq.q}</span>
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                  open === i ? "bg-primary text-primary-foreground" : "bg-muted text-foreground/60"
                }`}>
                  {open === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-7 pb-6 text-sm text-foreground/70 leading-relaxed border-t border-border/30 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
