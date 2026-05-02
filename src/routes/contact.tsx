import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Elvira Kujović" },
      { name: "description", content: "Contact the studio of Elvira Kujović for acquisitions, commissions and studio visits." },
      { property: "og:title", content: "Contact the Studio — Elvira Kujović" },
      { property: "og:description", content: "Acquisitions, commissions and studio visits." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="pt-40 pb-32">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="eyebrow">Write to the studio</p>
            <h1 className="font-display text-6xl md:text-7xl mt-4 leading-[0.95]">Begin a <em className="italic gold-text">conversation.</em></h1>
            <p className="mt-8 font-serif text-lg leading-relaxed text-foreground/80 max-w-md">
              For acquisitions, commissions or studio visits, please write — every message is read personally by the artist.
            </p>
            <div className="mt-10 space-y-5 font-serif text-lg">
              <div><p className="eyebrow mb-1">Email</p>studio@elvirakujovic.art</div>
              <div><p className="eyebrow mb-1">Studio</p>Berlin · Sarajevo · By appointment</div>
              <div><p className="eyebrow mb-1">Response</p>Within 48 hours</div>
            </div>
          </div>
          <form className="bg-cream p-8 md:p-10 border border-border space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="First name" name="first" />
              <Field label="Last name" name="last" />
            </div>
            <Field label="Email" name="email" type="email" />
            <Field label="Subject" name="subject" placeholder="Acquisition, commission, studio visit…" />
            <div>
              <label className="eyebrow block mb-2">Message</label>
              <textarea rows={6} className="w-full bg-background border border-border px-4 py-3 font-serif text-base focus:outline-none focus:border-gold transition" />
            </div>
            <button type="submit" className="group w-full bg-foreground text-background px-7 py-4 text-sm tracking-wider hover:bg-ink transition flex items-center justify-center gap-3">
              SEND MESSAGE
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow block mb-2">{label}</label>
      <input id={name} name={name} type={type} placeholder={placeholder}
        className="w-full bg-background border border-border px-4 py-3 font-serif text-base focus:outline-none focus:border-gold transition" />
    </div>
  );
}
