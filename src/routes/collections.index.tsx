import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/data/collections";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "Collections — Elvira Kujović" },
      { name: "description", content: "Browse curated collections of original paintings by Elvira Kujović — figures, florals, landscapes and abstract works." },
      { property: "og:title", content: "Collections — Elvira Kujović" },
      { property: "og:description", content: "Curated bodies of work in oil, ink and gold leaf." },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="pt-40 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <p className="eyebrow">Archive</p>
          <h1 className="font-display text-6xl md:text-8xl mt-4 leading-[0.9]">The <em className="italic gold-text">Collections</em></h1>
          <p className="font-serif text-xl text-muted-foreground max-w-2xl mt-8 leading-relaxed">
            Curated bodies of work that explore specific themes, techniques, and emotional terrains. 
            Each collection is a private meditation made public.
          </p>
        </div>
      </section>

      <section className="pb-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-px bg-border">
          {collections.map((c, i) => (
            <Link 
              to="/collections/$id" 
              params={{ id: c.id }} 
              key={c.id} 
              className="group bg-background p-8 md:p-12 hover:bg-cream/30 transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden bg-cream">
                <img src={c.image} alt={c.title} loading="lazy" width={900} height={700}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
              </div>
              <div className="mt-8 flex items-end justify-between">
                <div className="max-w-md">
                  <h3 className="font-display text-4xl mt-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground mt-3 font-serif italic line-clamp-2">{c.description}</p>
                </div>
                <ArrowUpRight size={24} className="text-foreground/40 group-hover:text-gold group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
