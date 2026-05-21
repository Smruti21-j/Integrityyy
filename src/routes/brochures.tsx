import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, FileText, ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/lib/products";

export const Route = createFileRoute("/brochures")({
  head: () => ({
    meta: [
      { title: "Brochure Downloads — Integriti Consulting" },
      {
        name: "description",
        content:
          "Download technical brochures for our complete machinery range.",
      },
      { property: "og:url", content: "/brochures" },
    ],
    links: [{ rel: "canonical", href: "/brochures" }],
  }),
  component: BrochuresPage,
});

function BrochuresPage() {
  return (
    <>
      <section className="relative bg-paper overflow-hidden">
        <div className="absolute inset-0 blueprint opacity-50" />
        <div className="container-edge relative py-20 md:py-28">
          <p className="eyebrow">Brochures</p>
          <h1 className="display-1 mt-6 text-ink max-w-4xl">
            Technical brochures for every <span className="text-brand">machinery line</span>.
          </h1>
          <p className="mt-7 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Browse and download the latest specification sheets for our complete catalogue.
          </p>
        </div>
      </section>

      <section className="bg-mist py-16 md:py-20">
        <div className="container-edge grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((p) => (
            <article key={p.slug} className="group bg-white rounded-2xl border border-border p-7 hover:border-brand hover:shadow-xl hover:shadow-brand/10 transition-all">
              <div className="flex items-start justify-between">
                <FileText className="h-8 w-8 text-brand" strokeWidth={1.5} />
                <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-sun-foreground bg-sun px-2.5 py-1 rounded-full">
                  PDF
                </span>
              </div>
              <h2 className="mt-6 text-lg font-display font-semibold text-ink">{p.name}</h2>
              <p className="mt-2 text-xs tracking-[0.22em] uppercase text-brand font-semibold">{p.category}</p>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{p.blurb}</p>
              <a
                href={p.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta mt-6 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-ink hover:text-brand transition-colors"
              >
                <Download className="h-4 w-4" /> Download brochure
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="relative bg-brand text-brand-foreground overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-sun/30 blur-3xl" />
        <div className="container-edge relative py-16 md:py-20 grid lg:grid-cols-12 gap-8 items-center">
          <h2 className="display-2 lg:col-span-8 text-white">Need a custom-spec document for your plant?</h2>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-sun text-sun-foreground px-7 py-4 text-sm font-bold tracking-wide uppercase rounded-full hover:bg-white transition-colors"
            >
              Request via team
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
