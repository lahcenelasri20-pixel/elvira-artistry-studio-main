import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useCart } from "@/hooks/use-cart";
import React, { useState, useEffect } from "react";
import { Trash2, ArrowRight, Minus, Plus, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const { items, totalPrice, removeItem, updateQuantity } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <section className="pt-60 pb-40">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-cream mb-8">
              <ShoppingBag size={40} strokeWidth={1} className="text-muted-foreground" />
            </div>
            <h1 className="font-display text-5xl mb-6">Your collection is empty.</h1>
            <p className="font-serif text-lg text-muted-foreground mb-12 max-w-md mx-auto">
              The studio's works are waiting for their place in your space. Explore the collections to begin.
            </p>
            <Link 
              to="/collections" 
              className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 text-sm tracking-widest hover:bg-ink transition"
            >
              EXPLORE COLLECTIONS
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="pt-40 pb-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <p className="eyebrow">Reserved Works</p>
          <h1 className="font-display text-6xl mt-4 mb-20">Your <em className="italic gold-text">Cart</em></h1>

          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <div className="border-t border-border">
                {items.map((item) => (
                  <div key={item.id} className="grid md:grid-cols-12 gap-8 py-10 border-b border-border items-center">
                    <div className="md:col-span-3">
                      <div className="aspect-square bg-cream overflow-hidden">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <div className="md:col-span-5">
                      <p className="eyebrow text-gold mb-1">{item.year}</p>
                      <h3 className="font-display text-2xl mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground font-serif italic">{item.medium} · {item.size}</p>
                    </div>
                    <div className="md:col-span-2 flex items-center justify-center gap-4">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:text-gold transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-display text-xl w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:text-gold transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <div className="md:col-span-2 text-right">
                      <p className="font-display text-xl mb-4">€ {(item.price * item.quantity).toLocaleString()}</p>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-red-500 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={18} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-cream/50 p-8 md:p-10 border border-border sticky top-32">
                <h3 className="font-display text-3xl mb-8">Summary</h3>
                <div className="space-y-4 font-serif text-lg mb-8 pb-8 border-b border-border">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Works</span>
                    <span>{items.reduce((sum, i) => sum + i.quantity, 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>€ {totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="italic text-sm text-gold">Calculated at checkout</span>
                  </div>
                </div>
                <div className="flex justify-between items-end mb-10">
                  <span className="eyebrow">Total Est.</span>
                  <span className="font-display text-4xl">€ {totalPrice.toLocaleString()}</span>
                </div>
                <Link 
                  to="/checkout"
                  className="group w-full bg-foreground text-background px-8 py-5 text-sm tracking-widest hover:bg-ink transition flex items-center justify-center gap-3"
                >
                  PROCEED TO ACQUISITION
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <p className="mt-6 text-xs text-center text-muted-foreground font-serif italic">
                  Private viewings and certificates of authenticity are included with every original work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
