import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/exhibitions")({
  head: () => ({
    meta: [
      { title: "Exhibitions — Elvira Kujović" },
      { name: "description", content: "Exhibitions and gallery representation for painter Elvira Kujović." },
      { property: "og:title", content: "Exhibitions — Elvira Kujović" },
      { property: "og:description", content: "Exhibitions and galleries." },
    ],
  }),
  component: ExhibitionsPage,
});

const exhibitions = [
  { y: "2024", t: "Verdant Hymn — Solo", v: "Galerie Lumen, Berlin" },
  { y: "2023", t: "Featured Artist", v: "Art Sarajevo Biennale" },
  { y: "2022", t: "Quiet Geometries — Group", v: "Maison&Objet, Paris" },
  { y: "2021", t: "Soft Profiles — Solo", v: "Atelier Vienna" },
  { y: "2019", t: "Mediterranean Light", v: "Galleria Continua, Venice" },
];

function ExhibitionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="pt-40 pb-20">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <p className="eyebrow">Public Record</p>
          <h1 className="font-display text-6xl md:text-8xl mt-4 leading-[0.9]">
            Selected <em className="italic gold-text">Exhibitions</em>
          </h1>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <h2 className="font-display text-4xl mb-8">Exhibitions</h2>
            <ul>
              {exhibitions.map((e) => (
                <li key={e.t} className="grid grid-cols-[70px_1fr] gap-4 py-5 border-b border-border">
                  <span className="font-display text-xl text-gold">{e.y}</span>
                  <div>
                    <p className="font-display text-xl">{e.t}</p>
                    <p className="text-sm text-muted-foreground mt-1">{e.v}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
