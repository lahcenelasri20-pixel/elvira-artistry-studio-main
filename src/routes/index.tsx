import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Quote } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import heroPainting from "@/assets/painting-hero.jpg";
import p1 from "@/assets/painting-1.jpg";
import p2 from "@/assets/painting-2.jpg";
import p3 from "@/assets/painting-3.jpg";
import p4 from "@/assets/painting-4.jpg";
import p5 from "@/assets/painting-5.jpg";
import p6 from "@/assets/painting-6.jpg";
import portrait from "@/assets/elvira-portrait.png";
import { collections as allCollections } from "@/data/collections";
import { useInventory } from "@/hooks/use-inventory";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Elvira Kujović — Contemporary Painter & Atelier" },
      { name: "description", content: "Original contemporary paintings by Elvira Kujović. Browse signature works, collections and exhibitions." },
      { property: "og:title", content: "Elvira Kujović — Contemporary Fine Art" },
      { property: "og:description", content: "Original paintings, collections and exhibitions by Elvira Kujović." },
      { property: "og:image", content: heroPainting },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { paintings, loading } = useInventory();
  const featured = paintings.slice(0, 3);

const press = [
  { name: "Galerie Lumen", place: "Berlin", year: "2024", type: "Solo Exhibition" },
  { name: "Art Sarajevo Biennale", place: "Sarajevo", year: "2023", type: "Featured Artist" },
  { name: "Maison&Objet", place: "Paris", year: "2022", type: "Curated Showcase" },
];

const testimonials = [
  { quote: "Elvira paints the way poets write — every stroke a held breath. Her canvases command quiet authority in any room they enter.", author: "Margaux Lévrier", role: "Curator, Galerie Lumen" },
  { quote: "We commissioned a triptych for the foyer of our hotel; guests pause before it. That is the highest compliment a work can earn.", author: "Henrik Olsen", role: "Owner, Hôtel Mer Blanche" },
  { quote: "There is an intelligence in her restraint. Kujović knows precisely when to stop — and that is rare.", author: "Dr. Ana Petrović", role: "Art Historian" },
];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <Header />

      {/* HERO */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 lg:col-span-7 animate-fade-up">
            <p className="eyebrow flex items-center gap-3">
              <span className="w-10 h-px bg-gold" />
              Contemporary Painter · Est. 2009
            </p>
            <h1 className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-tight">
              Painting <em className="italic gold-text">stillness</em>,
              <br /> one breath at a time.
            </h1>
            <p className="mt-8 text-lg md:text-xl font-serif text-muted-foreground max-w-xl leading-relaxed">
              Original works in oil, ink and gold leaf — each piece a private meditation made
              public. Acquire a painting or commission one for your space.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 text-sm tracking-wider hover:bg-ink transition-colors"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                CONTACT THE ARTIST
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <Link
                to="/collections"
                className="inline-flex items-center gap-3 border border-foreground/80 px-7 py-4 text-sm tracking-wider hover:bg-foreground hover:text-background transition-colors"
              >
                EXPLORE COVERS
              </Link>
            </div>
            <div className="mt-16 flex items-center gap-10 text-sm">
              <div>
                <p className="font-display text-3xl">120+</p>
                <p className="eyebrow mt-1">Works sold</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className="font-display text-3xl">23</p>
                <p className="eyebrow mt-1">Exhibitions</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className="font-display text-3xl">15</p>
                <p className="eyebrow mt-1">Years painting</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-5 relative animate-fade-up delay-200">
            <div className="absolute -inset-6 bg-gold-soft/30 -rotate-2" />
            <div className="relative">
              <img
                src={heroPainting}
                alt="Featured painting by Elvira Kujović"
                width={1024}
                height={1280}
                className="relative w-full h-auto object-cover"
                style={{ boxShadow: "var(--shadow-elegant)" }}
              />
              <div className="absolute -bottom-6 -left-6 bg-background border border-border px-5 py-4 max-w-[220px]">
                <p className="eyebrow">Featured Cover</p>
                <p className="font-display text-xl mt-1">Verdant Hymn</p>
                <p className="text-xs text-muted-foreground mt-1">Oil & gold leaf · 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12"><div className="hairline" /></div>

      {/* MOST VALUED ARTS */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="eyebrow">Selected Works</p>
              <h2 className="font-display text-5xl md:text-7xl mt-4 leading-[0.95]">
                Pieces the artist <em className="italic">holds dearest.</em>
              </h2>
            </div>
            <p className="font-serif text-lg text-muted-foreground max-w-md">
              Three works that mark a turning point in the studio — quiet, deliberate, and
              wholly her own.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map((n) => (
                <div key={n} className="animate-pulse">
                  <div className="bg-border/30 aspect-[4/5]" />
                  <div className="h-4 bg-border/20 w-2/3 mt-6" />
                  <div className="h-4 bg-border/10 w-1/3 mt-2" />
                </div>
              ))
            ) : featured.length === 0 ? (
              <p className="col-span-3 text-center py-20 font-serif italic text-muted-foreground">The studio is currently quiet. No featured works found.</p>
            ) : (
              featured.map((w, i) => (
                <article key={w.id || i} className="group cursor-pointer animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="relative overflow-hidden bg-cream aspect-[4/5]">
                    <img src={w.image} alt={w.title} loading="lazy" width={900} height={1100}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
                </div>
                <div className="mt-6 flex justify-between items-start">
                  <div>
                    <h3 className="font-display text-2xl">{w.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{w.medium}</p>
                  </div>
                  <div className="text-right">
                    <p className="eyebrow">{w.year}</p>
                    <p className="font-serif text-lg mt-1 gold-text">€ {w.price.toLocaleString()}</p>
                  </div>
                </div>
              </article>
            ))
          )}
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="py-24 md:py-32 bg-cream relative">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <p className="eyebrow">Bodies of Work</p>
            <h2 className="font-display text-5xl md:text-7xl mt-4">The Collections</h2>
            <div className="w-24 h-px bg-gold mx-auto mt-8" />
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-border">
            {allCollections.slice(0, 3).map((c, i) => (
              <Link 
                to="/collections/$id" 
                params={{ id: c.id }}
                key={c.id} 
                className="group bg-cream p-8 md:p-10 hover:bg-background transition-colors animate-fade-up" 
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className="aspect-[4/3] overflow-hidden bg-background">
                  <img src={c.image} alt={c.title} loading="lazy" width={900} height={700}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                </div>
                <div className="mt-6 flex items-end justify-between">
                  <div>
                    <p className="eyebrow">Collection</p>
                    <h3 className="font-display text-3xl mt-2">{c.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 font-serif italic line-clamp-1">{c.description}</p>
                  </div>
                  <ArrowUpRight size={22} className="text-foreground/40 group-hover:text-gold group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 relative">
            <div className="absolute -inset-4 bg-gold-soft/40 rotate-2" />
            <img src={portrait} alt="Portrait of Elvira Kujović" loading="lazy" width={900} height={1100}
              className="relative w-full h-auto object-cover" style={{ boxShadow: "var(--shadow-elegant)" }} />
          </div>
          <div className="md:col-span-7 md:pl-8">
            <p className="eyebrow">The Artist</p>
            <h2 className="font-display text-5xl md:text-6xl mt-4 leading-[1.05]">
              A practice rooted in <em className="italic gold-text">patience.</em>
            </h2>
            <p className="mt-8 font-serif text-lg leading-relaxed text-foreground/80">
              Born in Sarajevo and based between Berlin and the Adriatic coast, Elvira Kujović
              has spent fifteen years refining a vocabulary of restraint — figures dissolving into
              ground, gold leaf catching the last light of an afternoon, still lifes that hold
              their breath.
            </p>
            <p className="mt-4 font-serif text-lg leading-relaxed text-foreground/80">
              Her work has been collected privately across Europe and shown in galleries from
              Paris to Vienna. She paints slowly, lives quietly, and believes a canvas is finished
              only when it stops asking questions of her.
            </p>

            <div className="mt-10 grid sm:grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <p className="eyebrow">Education</p>
                <p className="font-serif mt-2 leading-snug">Akademie der Bildenden Künste, Vienna · MFA Painting</p>
              </div>
              <div>
                <p className="eyebrow">Residencies</p>
                <p className="font-serif mt-2 leading-snug">Cité Internationale des Arts, Paris · 2018</p>
              </div>
              <div>
                <p className="eyebrow">Represented</p>
                <p className="font-serif mt-2 leading-snug">Galerie Lumen, Berlin · since 2020</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRESS / SOCIAL PROOF */}
      <section className="py-24 md:py-32 bg-ink text-background relative">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="eyebrow text-background/50">Exhibitions · Galleries</p>
              <h2 className="font-display text-5xl md:text-7xl mt-4 leading-[0.95]">
                Where the work has <em className="italic gold-text">travelled.</em>
              </h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-background/10">
            {press.map((p) => (
              <div key={p.name} className="bg-ink p-8 group hover:bg-background/5 transition">
                <p className="eyebrow text-gold">{p.type}</p>
                <h3 className="font-display text-2xl mt-3">{p.name}</h3>
                <div className="flex justify-between items-end mt-6 pt-4 border-t border-background/10">
                  <p className="text-background/60 text-sm">{p.place}</p>
                  <p className="font-display text-xl text-gold">{p.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <p className="eyebrow">In Their Words</p>
            <h2 className="font-display text-5xl md:text-6xl mt-4">Voices from the gallery floor</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-border">
            {testimonials.map((t, i) => (
              <figure key={i} className="bg-background p-10 flex flex-col">
                <Quote size={32} className="text-gold mb-6" strokeWidth={1} />
                <blockquote className="font-serif text-xl leading-relaxed flex-1 italic">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-8 pt-6 border-t border-border">
                  <p className="font-display text-lg">{t.author}</p>
                  <p className="eyebrow mt-1">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 md:py-32 bg-cream relative">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="eyebrow">Contact the studio</p>
            <h2 className="font-display text-5xl md:text-7xl mt-4 leading-[0.95]">
              Begin a <em className="italic gold-text">conversation.</em>
            </h2>
            <p className="mt-8 font-serif text-lg text-muted-foreground leading-relaxed max-w-md">
              For acquisitions, commissions or studio visits, please write —
              every message is read personally by the artist.
            </p>
            <div className="mt-10 space-y-4 font-serif text-lg">
              <p><span className="eyebrow block mb-1">Email</span>studio@elvirakujovic.art</p>
              <p><span className="eyebrow block mb-1">Studio</span>Berlin · Sarajevo · By appointment</p>
            </div>
          </div>

          <form className="space-y-5 bg-background p-8 md:p-10 border border-border" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="First name" name="first" />
              <Field label="Last name" name="last" />
            </div>
            <Field label="Email" name="email" type="email" />
            <Field label="Subject" name="subject" placeholder="Acquisition, commission, studio visit…" />
            <div>
              <label className="eyebrow block mb-2">Message</label>
              <textarea rows={5} className="w-full bg-cream/50 border border-border px-4 py-3 font-serif text-base focus:outline-none focus:border-gold transition" />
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
        className="w-full bg-cream/50 border border-border px-4 py-3 font-serif text-base focus:outline-none focus:border-gold transition" />
    </div>
  );
}
