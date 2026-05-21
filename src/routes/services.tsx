import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Headphones, Settings, ClipboardList, Check } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Service & Support — Integriti Consulting" },
      {
        name: "description",
        content:
          "Helpline services, preventive maintenance, original spare parts and engineering consultancy — keeping your post-press lines running.",
      },
      { property: "og:title", content: "Service & Support — Integriti Consulting" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    icon: Headphones,
    title: "Helpline & Remote Service",
    points: [
      "Avoids costly disruption to production",
      "Most problems resolved in under two hours",
      "Direct secure remote access for precise diagnosis",
      "24/7 service available as an option",
    ],
    body: "Helpline services save you precious time and money by reducing both downtime and repair costs. Get fast access to technical experts who can identify and resolve issues remotely.",
    image: "https://integriticonsulting.in/wp-content/uploads/2025/08/service-and-support-title.jpeg",
  },
  {
    icon: Settings,
    title: "Maintenance & Spare Parts",
    points: [
      "Annual scheduled & preventive maintenance",
      "Specialised technicians on every visit",
      "Technical report after every intervention",
      "Original spare parts with limited lead times",
    ],
    body: "Convenient assistance services and preventive maintenance packages keep your systems at full efficiency, preventing unscheduled shutdowns and loss of production.",
    image: "https://integriticonsulting.in/wp-content/uploads/2025/08/Maintanence-and-Spares.jpg",
  },
  {
    icon: ClipboardList,
    title: "Consultancy & Design",
    points: [
      "Personalised technological consultancy",
      "Process & product expertise",
      "Right-fit machine recommendations",
      "Pre-purchase line design",
    ],
    body: "We study customer needs to design reliable, precise systems — providing specific consultancy tailored to the unique characteristics of the products being handled.",
    image: "https://integriticonsulting.in/wp-content/uploads/2025/08/Consultancy-and-Design.jpg",
  },
];

const PROCESS = [
  { n: "01", t: "Diagnose", d: "Connect with our helpline for remote diagnosis or schedule an on-site visit." },
  { n: "02", t: "Intervene", d: "Specialised technicians resolve, repair or replace components with original parts." },
  { n: "03", t: "Report", d: "Detailed technical report with checks performed and recommended improvements." },
  { n: "04", t: "Prevent", d: "Annual maintenance plan keeps your line at full operational efficiency." },
];

function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-paper overflow-hidden">
        <div className="absolute inset-0 blueprint opacity-50" />
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-brand-soft blur-3xl opacity-70" />
        <div className="container-edge relative py-20 md:py-28">
          <p className="eyebrow">Service & Support</p>
          <h1 className="display-1 mt-6 text-ink max-w-4xl">
            Reliable support throughout your machinery's{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-brand">lifecycle</span>
              <span className="absolute inset-x-0 bottom-1 h-3 bg-sun/70 -z-0" />
            </span>
            .
          </h1>
          <p className="mt-7 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Engineered uptime — through fast remote diagnostics, preventive maintenance and
            original spare parts, delivered by a dedicated network of specialised technicians.
          </p>
        </div>
      </section>

      {/* Service cards */}
      <section className="bg-background py-12 md:py-20">
        {SERVICES.map((s, i) => (
          <div key={s.title} className="container-edge py-12 md:py-16">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <s.icon className="h-7 w-7" strokeWidth={1.5} />
                </div>
                <p className="eyebrow mt-6">0{i + 1} · Service Pillar</p>
                <h2 className="display-2 mt-4 text-ink">{s.title}</h2>
                <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed">{s.body}</p>
                <ul className="mt-7 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sun text-sun-foreground shrink-0 mt-0.5">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-ink/85">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative">
                  <div className={`absolute -inset-3 ${i % 2 === 0 ? "bg-brand" : "bg-sun"} rounded-2xl ${i % 2 === 0 ? "rotate-1" : "-rotate-1"} opacity-90`} />
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Process */}
      <section className="bg-ink text-ink-foreground relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-40" />
        <div className="container-edge relative py-20 md:py-28">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sun flex items-center gap-2">
            <span className="w-7 h-0.5 bg-sun" /> How We Support You
          </p>
          <h2 className="display-2 mt-5 max-w-2xl text-white">
            A four-step process built for industrial uptime.
          </h2>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p) => (
              <div key={p.n} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-7 hover:border-sun transition-colors">
                <p className="text-4xl font-display font-semibold text-sun">{p.n}</p>
                <h3 className="mt-5 text-xl font-display tracking-tight text-white">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{p.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-14">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-sun text-sun-foreground px-7 py-4 text-sm font-bold tracking-wide uppercase rounded-full hover:bg-white transition-colors"
            >
              Open a service request
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
