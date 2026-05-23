import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Mail, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-28 bg-section-alt relative overflow-hidden">
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-primary/8 blur-3xl" />
      <div className="absolute -bottom-20 right-0 w-64 h-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <span className="text-sm font-bold uppercase tracking-widest text-primary block mb-3">Get in Touch</span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-heading leading-tight mb-6">
              Request Your
              <span className="block text-primary">Free Quote</span>
            </h2>
            <p className="text-base text-foreground/70 leading-relaxed mb-10">
              Tell us about your office and cleaning needs. We&apos;ll get back to you within 24 hours with a tailored, no-obligation quote.
            </p>

            <div className="space-y-5">
              <a href="tel:0234567891" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <Phone className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-foreground/50">Call Us</p>
                  <p className="font-bold text-heading">0234 567 891</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-foreground/50">Find Us</p>
                  <p className="font-bold text-heading text-sm">Kindersley House, Pinchin Street</p>
                  <p className="text-foreground/60 text-sm">Wapping, London E1 1RR</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-foreground/50">Email</p>
                  <p className="font-bold text-heading">hello@pristineofficecare.co.uk</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right form — glassmorphism */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="bg-white/60 backdrop-blur-xl border border-border/40 rounded-3xl p-8 sm:p-10 shadow-xl">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-black text-heading mb-2">Message Sent!</h3>
                  <p className="text-foreground/65">We&apos;ll be in touch within 24 hours with your free quote.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-foreground/60 block mb-2">First Name</label>
                      <Input
                        required
                        placeholder="Jane"
                        className="rounded-xl border-border/50 bg-white/80 focus:border-primary focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-foreground/60 block mb-2">Last Name</label>
                      <Input
                        required
                        placeholder="Smith"
                        className="rounded-xl border-border/50 bg-white/80 focus:border-primary focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/60 block mb-2">Company</label>
                    <Input
                      placeholder="Your Company Ltd"
                      className="rounded-xl border-border/50 bg-white/80 focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-foreground/60 block mb-2">Phone</label>
                      <Input
                        type="tel"
                        placeholder="07xxx xxxxxx"
                        className="rounded-xl border-border/50 bg-white/80 focus:border-primary focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-foreground/60 block mb-2">Email</label>
                      <Input
                        type="email"
                        required
                        placeholder="jane@company.com"
                        className="rounded-xl border-border/50 bg-white/80 focus:border-primary focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/60 block mb-2">Tell Us About Your Needs</label>
                    <Textarea
                      rows={4}
                      placeholder="Office size, cleaning frequency, any special requirements..."
                      className="rounded-xl border-border/50 bg-white/80 focus:border-primary focus:ring-primary resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-full py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-base shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
                  >
                    Send My Free Quote Request
                    <Send className="ml-2 w-5 h-5" />
                  </Button>
                  <p className="text-center text-xs text-foreground/50">No obligation. We&apos;ll respond within 24 hours.</p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
