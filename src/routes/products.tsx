import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/lib/products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Machinery Range — Integriti Consulting" },
      {
        name: "description",
        content:
          "Explore our complete machinery range for folding carton manufacturing — die cutting, folder gluers, lamination, foil stamping, window patching and more.",
      },
      { property: "og:title", content: "Machinery Range — Integriti Consulting" },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const visible = PRODUCTS;


  return (
    <>
      {/* Hero */}
      <section className="relative bg-paper overflow-hidden">
        <div className="absolute inset-0 blueprint opacity-50" />
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-brand-soft blur-3xl opacity-70" />
        <div className="container-edge relative py-20 md:py-28">
          <p className="eyebrow">Machinery Range</p>
          <h1 className="display-1 mt-6 text-ink max-w-4xl">
            Engineered systems for every stage of{" "}
            <span className="text-brand">folding carton</span> production.
          </h1>
          <p className="mt-7 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Browse our complete range — cutting, die cutting, lamination, foil stamping, gluing,
            inspection and more. Each line is supported by specialised technicians and original
            spare parts.
          </p>
        </div>
      </section>


      {/* Grid */}
      <section className="bg-mist py-16 md:py-20">
        <div className="container-edge">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((p) => (
              <article
                key={p.slug}
                className="group bg-white rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 hover:border-brand transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-mist overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-contain p-5 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 text-[10px] tracking-[0.22em] uppercase font-semibold bg-sun text-sun-foreground px-2.5 py-1 rounded-full">
                    {p.category}
                  </div>
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <h2 className="text-lg font-display font-semibold text-ink">{p.name}</h2>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.blurb}</p>
                  <a
                    href={p.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/cta mt-6 inline-flex items-center gap-1.5 text-xs tracking-[0.2em] uppercase font-semibold text-brand hover:text-ink transition-colors"
                  >
                    Specifications
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-brand text-brand-foreground overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-sun/30 blur-3xl" />
        <div className="container-edge relative py-16 md:py-20 grid lg:grid-cols-12 gap-8 items-center">
          <h2 className="display-2 lg:col-span-8 text-white">
            Need help choosing the right machine for your line?
          </h2>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-sun text-sun-foreground px-7 py-4 text-sm font-bold tracking-wide uppercase rounded-full hover:bg-white transition-colors"
            >
              Request consultation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
