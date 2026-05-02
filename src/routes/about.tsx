import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import portrait from "@/assets/elvira-portrait.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Elvira Kujović" },
      { name: "description", content: "The biography, education and artistic practice of contemporary painter Elvira Kujović." },
      { property: "og:title", content: "About Elvira Kujović" },
      { property: "og:description", content: "Biography, education and exhibitions." },
      { property: "og:image", content: portrait },
    ],
  }),
  component: AboutPage,
});

const timeline = [
  { y: "2009", t: "Begins painting full-time after MFA completion in Vienna." },
  { y: "2014", t: "First solo exhibition, Galerie Lumen, Berlin." },
  { y: "2018", t: "Residency at Cité Internationale des Arts, Paris." },
  { y: "2021", t: "Cover feature, ELLE Decoration." },
  { y: "2023", t: "Featured artist, Art Sarajevo Biennale." },
  { y: "2024", t: "Verdant Hymn series acquired by private foundation." },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="pt-40 pb-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="eyebrow">The Artist</p>
            <h1 className="font-display text-6xl md:text-7xl mt-4 leading-[0.95]">Elvira <em className="italic gold-text">Kujović</em></h1>
            <p className="font-serif text-xl mt-8 leading-relaxed text-foreground/80">
              Painter. Quietist. A student of light and the long pause.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gold-soft/40 rotate-2" />
            <img src={portrait} alt="Elvira Kujović" loading="lazy" width={900} height={1100}
              className="relative w-full h-auto" style={{ boxShadow: "var(--shadow-elegant)" }} />
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <div className="hairline mb-16" />
          <h2 className="font-display text-4xl mb-10">Biography</h2>
          <div className="space-y-6 font-serif text-lg leading-relaxed text-foreground/80">
            <p>Elvira Kujović (b. 1981, Sarajevo) is a contemporary painter whose work explores the territory between figuration and abstraction. After studying painting at the Akademie der Bildenden Künste in Vienna, she settled into a slow, deliberate studio practice — producing fewer than thirty works a year.</p>
            <p>Her paintings are held in private collections across Europe and have been exhibited in galleries from Paris to Vienna. Working primarily in oil, ink and gold leaf on linen, she returns repeatedly to a small set of motifs: the female figure, lilies, distant olive groves, and the light of late afternoon.</p>
            <p>She lives between Berlin and the Adriatic coast.</p>
          </div>

          <div className="hairline my-16" />
          <h2 className="font-display text-4xl mb-10">Selected Timeline</h2>
          <ul className="space-y-6">
            {timeline.map((e) => (
              <li key={e.y} className="grid grid-cols-[80px_1fr] gap-6 pb-6 border-b border-border last:border-0">
                <span className="font-display text-2xl text-gold">{e.y}</span>
                <span className="font-serif text-lg leading-snug text-foreground/85">{e.t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Footer />
    </div>
  );
}
