import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, ArrowUpRight, Building2 } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Integriti Consulting" },
      {
        name: "description",
        content:
          "Get in touch with Integriti Consulting in Ambernath, Maharashtra. Speak to our machinery and service specialists across India, Sri Lanka and Bangladesh.",
      },
      { property: "og:title", content: "Contact Integriti Consulting" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-paper overflow-hidden">
        <div className="absolute inset-0 blueprint opacity-50" />
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-brand-soft blur-3xl opacity-70" />
        <div className="container-edge relative py-20 md:py-28">
          <p className="eyebrow">Contact</p>
          <h1 className="display-1 mt-6 text-ink max-w-4xl">
            Let's engineer the right{" "}
            <span className="text-brand">post-press solution</span> for your plant.
          </h1>
        </div>
      </section>

      <section className="bg-background py-20 md:py-28">
        <div className="container-edge grid lg:grid-cols-12 gap-10">
          {/* Info panel */}
          <aside className="lg:col-span-5 bg-ink text-ink-foreground rounded-2xl p-8 md:p-10 self-start relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-sun/20 rounded-full blur-2xl" />
            <div className="relative space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sun">Head Office</p>
                <p className="mt-5 flex items-start gap-3 text-sm text-white/85">
                  <Building2 className="h-4 w-4 mt-0.5 text-sun shrink-0" />
                  <span>
                    {SITE.address.line1}<br />
                    {SITE.address.line2}<br />
                    {SITE.address.line3}<br />
                    {SITE.address.line4}<br />
                    {SITE.address.line5}
                  </span>
                </p>
              </div>

              <div className="space-y-3 pt-6 border-t border-white/10">
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-sm text-white/85 hover:text-sun">
                  <Phone className="h-4 w-4 text-sun" /> {SITE.phone}
                </a>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-sm text-white/85 hover:text-sun">
                  <Mail className="h-4 w-4 text-sun" /> {SITE.email}
                </a>
                <p className="flex items-center gap-3 text-sm text-white/85">
                  <MapPin className="h-4 w-4 text-sun" /> Ambernath, Maharashtra
                </p>
              </div>

              <div className="pt-6 border-t border-white/10">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sun">Markets</p>
                <p className="mt-4 text-sm text-white/70 leading-relaxed">
                  India · Sri Lanka · Bangladesh — with exclusive alliances across Germany, France,
                  Italy, Spain, USA, China and Taiwan.
                </p>
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-7">
            <p className="eyebrow">Send Us a Message</p>
            <h2 className="display-2 mt-5 text-ink">Tell us about your project.</h2>

            {submitted ? (
              <div className="mt-10 border-2 border-brand bg-brand-soft p-8 rounded-2xl">
                <p className="text-lg font-display font-semibold text-ink">Thank you — we've received your enquiry.</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Our team will reach out within one business day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-10 grid gap-6"
              >
                <Field label="Name" name="name" />
                <Field type="email" label="Email" name="email" required />
                <Field label="Subject" name="subject" />
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase font-semibold text-muted-foreground mb-2">
                    Massage
                  </label>
                  <textarea
                    name="message"
                    rows={6}
                    required
                    className="w-full bg-white border border-border rounded-xl focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft px-4 py-3 text-sm transition-all"
                  />
                </div>
                <div className="pt-2">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 bg-brand text-brand-foreground px-7 py-4 text-sm font-semibold tracking-wide uppercase rounded-full hover:bg-ink transition-colors"
                  >
                    Submit
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-edge py-16 grid md:grid-cols-3 gap-6">
          {[
            { t: "Response Time", v: "< 1 business day" },
            { t: "Service Coverage", v: "Pan-India + Sri Lanka & Bangladesh" },
            { t: "Helpline Resolution", v: "Most issues under 2 hours" },
          ].map((s) => (
            <div key={s.t} className="bg-white p-7 rounded-2xl border border-border">
              <p className="eyebrow">{s.t}</p>
              <p className="mt-4 text-2xl font-display font-semibold tracking-tight text-ink">{s.v}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs tracking-[0.2em] uppercase font-semibold text-muted-foreground mb-2">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full bg-white border border-border rounded-xl focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft px-4 py-3 text-sm transition-all"
      />
    </div>
  );
}
