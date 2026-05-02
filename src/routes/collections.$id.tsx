import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { collections, getCollectionPaintings } from "@/data/collections";
import { useCart } from "@/hooks/use-cart";
import { useInventory } from "@/hooks/use-inventory";
import { ShoppingCart, ArrowLeft, Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/collections/$id")({
  component: CollectionDetailPage,
});

function CollectionDetailPage() {
  const { id } = Route.useParams();
  const { paintings: allPaintings, loading, error } = useInventory();
  const collection = collections.find((c) => c.id === id);
  const paintings = allPaintings.filter(p => p.collectionId === id);
  const { addItem } = useCart();

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl mb-4">Collection not found</h1>
          <Link to="/collections" className="text-gold hover:underline">Return to collections</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = (p: any) => {
    addItem(p);
    toast.success(`${p.title} added to your collection`, {
      description: "You can view your reserved works in the cart.",
      action: {
        label: "View Cart",
        onClick: () => window.location.href = "/cart",
      },
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-40 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <Link 
            to="/collections" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12 group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back to Collections
          </Link>
          <p className="eyebrow">Collection</p>
          <h1 className="font-display text-6xl md:text-8xl mt-4 leading-[0.9]">{collection.title}</h1>
          <p className="font-serif text-xl text-muted-foreground max-w-2xl mt-8 leading-relaxed italic">
            "{collection.description}"
          </p>
        </div>
      </section>

      <section className="pb-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="animate-spin text-gold" size={40} />
              <p className="font-serif italic text-muted-foreground">Opening the archive...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-destructive font-serif mb-4">Error loading collection: {error}</p>
              <button onClick={() => window.location.reload()} className="text-gold hover:underline">Try again</button>
            </div>
          ) : paintings.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-serif italic text-muted-foreground">No works found in this collection archive yet.</p>
            </div>
          ) : (
            <div className="grid gap-24">
            {paintings.map((p, i) => (
              <div key={p.id} className={`grid md:grid-cols-12 gap-12 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className={`md:col-span-7 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="relative overflow-hidden bg-cream shadow-2xl">
                    <img 
                      src={p.image} 
                      alt={p.title} 
                      className="w-full h-auto object-cover transition-transform duration-[2000ms] hover:scale-105"
                    />
                  </div>
                </div>
                <div className={`md:col-span-5 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className="max-w-md">
                    <p className="eyebrow text-gold mb-2">{p.year}</p>
                    <h2 className="font-display text-4xl md:text-5xl mb-6">{p.title}</h2>
                    
                    <div className="space-y-6 font-serif text-lg text-muted-foreground leading-relaxed">
                      <p>{p.description}</p>
                      
                      <div className="pt-6 border-t border-border space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="eyebrow">Medium</span>
                          <span>{p.medium}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="eyebrow">Dimensions</span>
                          <span>{p.size}</span>
                        </div>
                        <div className="flex justify-between items-end pt-4">
                          <span className="eyebrow text-foreground">Acquisition Price</span>
                          <span className="font-display text-3xl text-foreground">€ {p.price.toLocaleString()}</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => handleAddToCart(p)}
                        className="group w-full mt-8 bg-foreground text-background px-8 py-5 text-sm tracking-widest hover:bg-ink transition-all flex items-center justify-center gap-3"
                      >
                        ADD TO COLLECTION
                        <Plus size={18} className="group-hover:rotate-90 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
