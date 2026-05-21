import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-ink text-ink-foreground/85 text-xs">
        <div className="container-edge flex h-9 items-center justify-between">
          <p className="tracking-[0.18em] uppercase text-white/70">
            Premium Post-Press Machinery · Since 2014
          </p>
          <div className="flex items-center gap-6">
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-sun">
              <Phone className="h-3 w-3" /> {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="hover:text-sun">{SITE.email}</a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-sm"
            : "bg-background border-b border-transparent"
        }`}
      >
        <div className="container-edge flex h-18 md:h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group py-3">
            <img src={SITE.logo} alt="Integriti Consulting" className="h-10 md:h-12 w-auto" />
            <span className="sr-only">{SITE.name}</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="relative px-4 py-2 text-sm font-medium text-foreground/70 hover:text-ink transition-colors"
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{
                  className:
                    "relative px-4 py-2 text-sm font-semibold text-ink after:absolute after:left-4 after:right-4 after:-bottom-1 after:h-[3px] after:bg-sun",
                }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-brand text-brand-foreground px-5 py-2.5 text-sm font-semibold tracking-wide rounded-full hover:bg-ink transition-colors"
            >
              Request Quote
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 text-foreground"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-ink text-ink-foreground lg:hidden">
          <div className="container-edge flex h-16 items-center justify-between">
            <img src={SITE.logo} alt="" className="h-10 w-auto bg-white rounded p-1" />
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="container-edge mt-6 flex flex-col">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-5 text-3xl font-display tracking-tight border-b border-white/10 hover:text-sun transition-colors"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-10 inline-flex items-center justify-center gap-2 bg-sun text-sun-foreground py-4 text-sm font-bold tracking-widest uppercase rounded-full"
            >
              Request Quote <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
