import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Globe, Building2 } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Integriti Consulting" },
      {
        name: "description",
        content:
          "Founded in 2014 by Kaushik Deshpande, Integriti Consulting supplies premium post-press machinery across India, Sri Lanka and Bangladesh.",
      },
      { property: "og:title", content: "About Integriti Consulting" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const HUBS = ["Mumbai", "Delhi", "Kolkata", "Chennai", "Hyderabad", "Bengaluru", "Pune"];

function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-paper overflow-hidden">
        <div className="absolute inset-0 blueprint opacity-50" />
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-brand-soft blur-3xl opacity-70" />
        <div className="container-edge relative py-20 md:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">About Us</p>
            <h1 className="display-1 mt-6 text-ink">
              Innovation at its finest —{" "}
              <span className="text-brand">About Integriti Consulting</span>.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <div className="grid grid-cols-3 gap-3">
              {[
                { k: "10+", v: "Years" },
                { k: "250+", v: "Installs" },
                { k: "10+", v: "Group Co." },
              ].map((s) => (
                <div key={s.v} className="bg-white rounded-2xl p-5 border border-border text-center shadow-sm">
                  <p className="text-3xl font-display font-semibold text-brand">{s.k}</p>
                  <p className="mt-2 text-[10px] tracking-[0.22em] uppercase text-muted-foreground">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-edge grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-5 -left-5 w-32 h-32 bg-sun rounded-2xl -z-0" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
              <img
                src="https://integriticonsulting.in/wp-content/uploads/2025/08/who-we-are.jpeg"
                alt="Who we are"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow">Who We Are</p>
            <h2 className="display-2 mt-5 text-ink">
              Premium post-press equipment for the folding cartons business.
            </h2>
            <div className="mt-8 space-y-5 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                We are one of India's leading suppliers of machinery for printing, converting,
                label, flexible, folding carton and corrugated industries.
              </p>
              <p>
                Founded in 2014 by Mr. Kaushik Deshpande in Mumbai, India. INTEGRITI CONSULTING has
                a presence in India, Sri Lanka and Bangladesh.
              </p>
              <p>
                The INTEGRITI CONSULTING ecosystem is made up of more than 10 businesses with
                leadership positions in their respective markets.
              </p>
              <p>
                INTEGRITI CONSULTING is dedicated to continuous improvement and accelerating
                innovation to make a meaningful impact. Each business unit is backed by INTEGRITI
                CONSULTING and its resources.
              </p>
              <p>
                INTEGRITI CONSULTING's business system empowers our businesses to make a tangible
                difference in lives around the world — we take on the most pressing challenges and
                leverage our expertise in science and technology to deliver transformative
                innovations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Presence + Alliance */}
      <section className="bg-mist py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 blueprint opacity-40" />
        <div className="container-edge relative grid lg:grid-cols-2 gap-10">
          <div className="bg-white rounded-2xl p-8 md:p-10 border border-border">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Building2 className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <p className="eyebrow mt-6">All Over India Presence</p>
            <h3 className="display-2 mt-4 text-ink text-3xl">A network built for India.</h3>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Our team of specialists develops solutions specifically crafted to address the varied
              requirements of each client. We work with a large network of partners and
              collaborators to deliver services effectively across India.
            </p>
            <div className="mt-7">
              <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground mb-3">Service hubs</p>
              <div className="flex flex-wrap gap-2">
                {HUBS.map((c) => (
                  <span key={c} className="text-xs tracking-widest uppercase px-3 py-1.5 border border-border bg-mist rounded-full text-ink/80">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-ink text-ink-foreground rounded-2xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-sun/20 rounded-full blur-2xl" />
            <div className="relative">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sun text-sun-foreground">
                <Globe className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sun mt-6">Exclusive Alliance</p>
              <h3 className="display-2 mt-4 text-white text-3xl">
                The only Indian partner for some of the world's finest manufacturers.
              </h3>
              <p className="mt-5 text-white/70 leading-relaxed">
                We are the only company in India promoting high-value and sophisticated post-press
                machinery from Germany, France, Italy, Spain, the United States, China and Taiwan —
                with exclusive tie-ups for sales and service with premium global brands.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {SITE.partners.map((p) => (
                  <span key={p} className="text-sm font-display font-semibold px-4 py-2 bg-white text-ink rounded-full">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSR */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-edge grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">Corporate Social Responsibility</p>
            <h2 className="display-2 mt-5 text-ink">Building long-term value for our stakeholders.</h2>
            <div className="mt-7 space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                INTEGRITI CONSULTING is a group that aims to create long-term sustainable economic,
                social and environmental value for its stakeholders.
              </p>
              <p>
                All INTEGRITI CONSULTING companies apply the principles of Corporate Social
                Responsibility in their activities, conciliating business goals with social and
                environmental impact, and bringing value to their communities.
              </p>
              <p>
                INTEGRITI CONSULTING aims for high levels of economic and environmental efficiency
                in all its offices, always striving to improve wellness and life quality for all
                collaborators.
              </p>
              <p>
                INTEGRITI CONSULTING is also committed to improving production capabilities by
                introducing new technologies, while preventing and controlling environmental impact.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -bottom-5 -right-5 w-32 h-32 border-4 border-brand rounded-2xl" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="https://integriticonsulting.in/wp-content/uploads/2025/08/corporate-social-responsibility.webp"
                  alt="Corporate social responsibility"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-brand text-brand-foreground overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-sun/30 blur-3xl" />
        <div className="container-edge relative py-16 md:py-20 grid lg:grid-cols-12 gap-8 items-center">
          <h2 className="display-2 lg:col-span-8 text-white">
            Discuss your next post-press line with our specialists.
          </h2>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-sun text-sun-foreground px-7 py-4 text-sm font-bold tracking-wide uppercase rounded-full hover:bg-white transition-colors"
            >
              Start the conversation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
