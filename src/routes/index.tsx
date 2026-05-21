import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Check, Handshake, Truck, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Integriti Consulting — Welcome" },
      {
        name: "description",
        content:
          "One of India's leading suppliers of machinery for printing, converting, label, flexible, folding carton and corrugated industries.",
      },
      { property: "og:title", content: "Integriti Consulting" },
      {
        property: "og:description",
        content:
          "Exclusive alliances with KAS, Pakea, Blema and premium global manufacturers.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const HERO_IMAGE = "https://integriticonsulting.in/wp-content/uploads/2025/08/Window-Paching-1.webp";
const ABOUT_IMG = "https://integriticonsulting.in/wp-content/uploads/2025/08/about-us.jpeg";
const ALLIANCE_IMG = "https://integriticonsulting.in/wp-content/uploads/2024/05/EXCLUSIVE-ALLIANCE-01.jpg";
const INDIA_IMG = "https://integriticonsulting.in/wp-content/uploads/2023/04/img02.png";

const CLIENT_LOGOS = [
  "32.jpg","16.jpg","6.jpg","2.jpg","18.jpg","5.jpg","10.jpg","15.jpg",
  "8.jpg","11.jpg","31.jpg","22.jpg","20.jpg","13.jpg","28.jpg","30.jpg",
  "9.jpg","25.jpg","27.jpg","17.jpg","21.jpg","14.jpg","19.jpg","23.jpg",
  "24.jpg","3.jpg","29.jpg",
];

function HomePage() {
  const featured = PRODUCTS.slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="relative bg-paper overflow-hidden">
        <div className="absolute inset-0 blueprint opacity-60" />
        <div className="absolute -top-32 -right-32 w-[680px] h-[680px] rounded-full bg-brand-soft blur-3xl opacity-70" />
        <div className="absolute top-40 left-1/3 w-3 h-3 rounded-full bg-sun" />

        <div className="container-edge relative pt-16 md:pt-24 pb-20 md:pb-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative z-10">
            <p className="eyebrow reveal">Welcome to Integriti Consulting</p>
            <h1 className="display-1 mt-6 text-ink reveal reveal-delay-1">
              Window Patching with{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-brand">V&nbsp;Cut</span>
                <span className="absolute inset-x-0 bottom-1 h-3 bg-sun/70 -z-0" />
              </span>{" "}
              and Creasing.
            </h1>
            <ul className="mt-10 space-y-4 reveal reveal-delay-2">
              {[
                "Reduced down time and increased productivity",
                "Easy to use Operating Panel",
                "Minimum Maintenance",
              ].map((b) => (
                <li key={b} className="flex items-center gap-4 text-base md:text-lg text-ink/85">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sun text-sun-foreground shrink-0">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-4 reveal reveal-delay-3">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 bg-brand text-brand-foreground px-7 py-4 text-sm font-semibold tracking-wide uppercase rounded-full hover:bg-ink transition-colors"
              >
                Take a look at Our Range
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide uppercase text-ink hover:text-brand"
              >
                Machinery Range <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-brand to-brand-deep rounded-[28px] rotate-2 opacity-90" />
            <div className="relative bg-white rounded-[24px] overflow-hidden shadow-2xl shadow-brand/20">
              <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 bg-ink text-white text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full">
                <span className="h-1.5 w-1.5 rounded-full bg-sun animate-pulse" /> 
              </div>
              <img src={HERO_IMAGE} alt="Window Patching Machine" className="w-full h-auto object-contain" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-sun text-sun-foreground rounded-2xl px-5 py-4 shadow-xl rotate-[-3deg] hidden md:block">
              <p className="text-2xl font-display font-bold leading-none">250+</p>
              <p className="text-[10px] tracking-[0.2em] uppercase mt-1">Installations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CLAIMS TO FAME */}
      <section className="bg-background py-20 md:py-28 relative">
        <div className="container-edge">
          <div className="max-w-2xl mx-auto text-center">
            <p className="eyebrow justify-center" style={{ display: "inline-flex" }}>Our edge</p>
            <h2 className="display-2 mt-5 text-ink">Our Claims to Fame</h2>
            <div className="mt-6 inline-block w-20 h-1 bg-sun rounded-full" />
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Handshake,
                t: "Decade of Experience",
                d: "Our dedication to innovation, creativity, and superior customer service has established us as a reliable partner for companies to produce top-notch machinery with almost 10 years of expertise.",
              },
              {
                icon: Truck,
                t: "Range of Products",
                d: "With 250 plus installations, the company deals in 25+ products for folding cartons industry related products.",
              },
              {
                icon: Sparkles,
                t: "Commercial Expertise",
                d: "We also provide recommendations to our clients on machines that will function best for them before they make a purchase.",
              },
            ].map((c, i) => (
              <div
                key={c.t}
                className="group relative bg-white rounded-2xl p-8 md:p-10 border border-border hover:border-brand transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10"
              >
                <span className="absolute -top-3 right-6 text-xs font-mono tracking-widest text-brand/60">
                  0{i + 1}
                </span>
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand group-hover:bg-brand group-hover:text-brand-foreground transition-colors">
                  <c.icon className="h-8 w-8" strokeWidth={1.5} />
                </div>
                <h3 className="mt-7 text-xl font-display font-semibold text-ink">{c.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.d}</p>
                <div className="mt-6 h-1 w-12 bg-sun rounded-full group-hover:w-20 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-16 md:py-20 bg-ink text-ink-foreground overflow-hidden">
        <div className="absolute inset-0 grain opacity-40" />
        <div className="container-edge relative grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 text-center md:text-left">
          {[
            { k: "10+", v: "Sector Years" },
            { k: "3+", v: "Exported Country" },
            { k: "250+", v: "Customers" },
            { k: "25+", v: "Machine Produced" },
          ].map((s) => (
            <div key={s.v} className="md:border-l md:border-white/10 md:pl-6 first:border-l-0">
              <p className="text-5xl md:text-6xl font-display font-semibold tracking-tight text-white">
                {s.k}
              </p>
              <p className="mt-3 text-xs tracking-[0.22em] uppercase text-sun">{s.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-edge grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-sun rounded-2xl -z-0" />
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl shadow-xl">
              <img src={ABOUT_IMG} alt="About Integriti" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow">About Us</p>
            <h2 className="display-2 mt-5 text-ink">A decade of premium post-press equipment.</h2>
            <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              Integreti Consulting has served as an analogy for premium post press equipment used in
              the folding cartons business. Mr. Kaushik founded Integriti Consulting in the year
              2014. With almost ten years of enlightening experience, Integriti Consulting has
              amassed a wealth of expertise in outsourcing top-notch equipment throughout the world
              and the goal of helping customers choose the right product by offering them quick and
              high-quality services.
            </p>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold tracking-wide uppercase text-brand hover:text-ink"
            >
              Read the full story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ALL OVER INDIA PRESENCE */}
      <section className="bg-mist py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 blueprint opacity-40" />
        <div className="container-edge relative grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">Reach</p>
            <h2 className="display-2 mt-5 text-ink">All Over India Presence</h2>
            <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              Our team of specialists is committed to giving our customers the best services
              possible. Together, they develop solutions that are specifically crafted to address
              the various requirements of each of our clients. Our business has a significant
              presence in several locations around the nation, including Delhi, Mumbai, Kolkata,
              Chennai, Hyderabad, Bengaluru, Pune, and more.
            </p>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              We work with a huge network of partners and collaborators to offer services
              effectively all throughout India. We have developed a reputation as one of the
              greatest service providers in the nation because of our dedication to providing
              high-quality services — growing our presence throughout India (except the
              North-Eastern part of India and states like Sikkim, Odisha and Lakshadweep) and
              constantly enhancing our services to cater for many more years to come.
            </p>
            <div className="mt-8 p-6 bg-white border-l-4 border-sun rounded-r-xl">
              <p className="text-sm font-semibold text-ink uppercase tracking-wider">
                Exclusive alliances with international partners
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                We have collaborations with esteemed firms such as <strong>KAS</strong>,{" "}
                <strong>Pakea</strong>, <strong>Blema</strong> and many more for India,
                Bangladesh and Sri Lanka.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative bg-white p-8 rounded-2xl shadow-xl">
              <img src={INDIA_IMG} alt="India presence" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* EXCLUSIVE ALLIANCE */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-edge grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="eyebrow">Global partnerships</p>
            <h2 className="display-2 mt-5 text-ink">Exclusive Alliance</h2>
            <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              We are the only company in India promoting high-value and sophisticated post-press
              machinery from Germany, France, Italy, Spain, the United States, China and Taiwan
              and have exclusive tie-ups for sales and service with premium brands across the
              globe.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {["Germany", "France", "Italy", "Spain", "USA", "China", "Taiwan", "India", "Sri Lanka"].map((c) => (
                <span
                  key={c}
                  className="text-xs tracking-widest uppercase text-ink/70 border border-border bg-white py-3 text-center rounded-md hover:border-brand hover:text-brand transition-colors"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            <div className="absolute -bottom-5 -right-5 w-32 h-32 bg-sun rounded-2xl -z-0" />
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img src={ALLIANCE_IMG} alt="Exclusive alliance" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* MACHINERY RANGE TEASER */}
      <section className="bg-ink text-ink-foreground py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-40" />
        <div className="container-edge relative">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-sun flex items-center gap-2">
                <span className="w-7 h-0.5 bg-sun" /> Machinery Range
              </p>
              <h2 className="display-2 mt-5 text-white">Engineered for production-scale carton manufacturing.</h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 self-start md:self-end text-sm font-semibold tracking-wide uppercase text-sun hover:text-white"
            >
              View full range <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <a
                key={p.slug}
                href={p.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white text-ink rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform"
              >
                <div className="aspect-[4/3] bg-mist overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex items-start justify-between gap-4 border-t border-border">
                  <div>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-brand font-semibold">{p.category}</p>
                    <h3 className="mt-2 text-lg font-display font-semibold">{p.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.blurb}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-ink/40 transition-all group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>


      {/* OUR CLIENTS */}
      <section className="bg-mist py-20 md:py-24 overflow-hidden">
        <div className="container-edge text-center">
          <p className="eyebrow justify-center" style={{ display: "inline-flex" }}>Our Clients</p>
          <h2 className="display-2 mt-5 text-ink">Trusted by leading converters.</h2>
        </div>
        <div className="mt-14 relative">
          <div className="marquee flex gap-12 w-max">
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex items-center gap-12 px-6">
                {CLIENT_LOGOS.map((n) => (
                  <div key={`${dup}-${n}`} className="bg-white rounded-xl p-4 h-20 w-32 flex items-center justify-center shadow-sm">
                    <img
                      src={`https://integriticonsulting.in/wp-content/uploads/2025/08/${n}`}
                      alt=""
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-brand text-brand-foreground overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-sun/30 blur-3xl" />
        <div className="container-edge relative py-20 md:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-sun">Plan your line</p>
            <h2 className="display-2 mt-5 text-white">Let's engineer the right machinery for your plant.</h2>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-4 lg:justify-end">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-sun text-sun-foreground px-7 py-4 text-sm font-bold tracking-wide uppercase rounded-full hover:bg-white transition-colors"
            >
              Contact Us
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white px-7 py-4 text-sm font-semibold tracking-wide uppercase rounded-full hover:bg-white/10 transition-colors"
            >
              {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
