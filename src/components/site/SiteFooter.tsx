import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sun via-brand to-sun" />
      <div className="absolute inset-0 grain opacity-50 pointer-events-none" />

      <div className="container-edge relative py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3 bg-white rounded-lg px-3 py-2">
              <img src={SITE.logo} alt={SITE.name} className="h-10 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed text-white/65 max-w-md">
              {SITE.description}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {SITE.partners.map((p) => (
                <span
                  key={p}
                  className="text-xs tracking-[0.2em] uppercase text-sun border border-sun/40 px-3 py-1.5 rounded-full"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-sun mb-5">Navigate</p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-sm text-white/75 hover:text-sun transition-colors">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-sun">Get in touch</p>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="flex items-start gap-3 text-sm text-white/80 hover:text-sun">
              <Phone className="h-4 w-4 mt-0.5 text-sun" /> {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-start gap-3 text-sm text-white/80 hover:text-sun">
              <Mail className="h-4 w-4 mt-0.5 text-sun" /> {SITE.email}
            </a>
            <p className="flex items-start gap-3 text-sm text-white/70">
              <MapPin className="h-4 w-4 mt-0.5 text-sun shrink-0" />
              <span>
                {SITE.address.line1}<br />
                {SITE.address.line2}<br />
                {SITE.address.line3}<br />
                {SITE.address.line4}<br />
                {SITE.address.line5}
              </span>
            </p>
            <Link to="/contact" className="group inline-flex items-center gap-2 mt-4 text-sm font-semibold text-sun hover:text-white">
              Speak with our specialists
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="tracking-widest uppercase">Mumbai · India · Sri Lanka · Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
