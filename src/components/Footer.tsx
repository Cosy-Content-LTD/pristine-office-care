import { motion } from "framer-motion";
import { Sparkles, Phone, MapPin, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  const services = [
    "Daily Office Cleaning",
    "Deep Clean & Sanitise",
    "Window & Glass Cleaning",
    "Air & Ventilation",
    "Waste Management",
    "End-of-Tenancy",
  ];

  const links = [
    { label: "Services", href: "#services" },
    { label: "Why Choose Us", href: "#why-us" },
    { label: "Our Process", href: "#process" },
    { label: "Service Areas", href: "#coverage" },
    { label: "FAQ", href: "#faq" },
    { label: "Get a Quote", href: "#contact" },
  ];

  return (
    <footer className="bg-secondary text-white">
      {/* CTA strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-black">Ready for a spotless office?</p>
            <p className="text-white/60 text-sm mt-1">Get your free, no-obligation quote today.</p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-accent text-secondary font-black rounded-full px-8 py-4 hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl whitespace-nowrap"
          >
            Request Free Quote
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="leading-tight">
                <span className="text-sm font-black uppercase tracking-tight text-white block">Pristine</span>
                <span className="text-xs font-semibold text-primary uppercase tracking-widest block">Office Care</span>
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed mb-6">
              Professional office cleaning services in Wapping, East London. Fully insured, certified professionals with 10+ years of experience.
            </p>
            <div className="space-y-3">
              <a href="tel:0234567891" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-primary" />
                0234 567 891
              </a>
              <div className="flex items-start gap-2 text-sm text-white/70">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Kindersley House, Pinchin Street, Wapping, London E1 1RR</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Mail className="w-4 h-4 text-primary" />
                hello@pristineofficecare.co.uk
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">Services</p>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm text-white/65 hover:text-white transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">Quick Links</p>
            <ul className="space-y-2.5">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-white/65 hover:text-white transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">Credentials</p>
            <div className="space-y-3">
              {["Fully Insured", "DBS-Checked Staff", "Certified Professionals", "Eco-Friendly Products", "10+ Years Experience"].map((c) => (
                <div key={c} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-sm text-white/65">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">&copy; {year} Pristine Office Care. All rights reserved.</p>
          <p className="text-xs text-white/40">Based in Wapping, London &mdash; Serving Greater London</p>
        </div>
      </div>
    </footer>
  );
}
