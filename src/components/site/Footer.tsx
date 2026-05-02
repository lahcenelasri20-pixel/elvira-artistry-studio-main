import { Link } from "@tanstack/react-router";
import { Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-background mt-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-background/50">The Atelier</p>
            <h3 className="font-display text-4xl md:text-5xl mt-4 leading-tight">
              Elvira <span className="italic gold-text">Kujović</span>
            </h3>
            <p className="mt-6 text-background/60 max-w-md font-serif text-lg leading-relaxed">
              Each painting is an inquiry — a slow conversation between pigment, memory and light.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-background/50 mb-4">Navigate</p>
            <ul className="space-y-3 text-background/80">
              <li><Link to="/collections" className="hover:text-gold transition">Collections</Link></li>
              <li><Link to="/about" className="hover:text-gold transition">About</Link></li>
              <li><Link to="/exhibitions" className="hover:text-gold transition">Exhibitions</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow text-background/50 mb-4">Studio</p>
            <p className="text-background/80 leading-relaxed">
              Studio Kujović<br />
              By appointment · Berlin & Sarajevo
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 border border-background/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-ink transition" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="#" className="w-10 h-10 border border-background/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-ink transition" aria-label="Email"><Mail size={16} /></a>
            </div>
          </div>
        </div>

        <div className="hairline my-12 opacity-30" />
        <div className="flex flex-col md:flex-row justify-between gap-4 text-xs text-background/50">
          <p>© {new Date().getFullYear()} Elvira Kujović. All works and images protected.</p>
          <p className="font-serif italic">Crafted with quiet devotion.</p>
        </div>
      </div>
    </footer>
  );
}
