import { Painting } from "@/data/paintings";

export interface CartItem extends Painting {
  quantity: number;
}

class CartStore {
  private items: CartItem[] = [];
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("cart");
    if (saved) {
      try {
        this.items = JSON.parse(saved);
      } catch (e) {
        this.items = [];
      }
    }
  }

  private saveToStorage() {
    if (typeof window === "undefined") return;
    localStorage.setItem("cart", JSON.stringify(this.items));
    this.notify();
  }

  getItems() {
    return this.items;
  }

  addItem(painting: Painting) {
    const existing = this.items.find(item => item.id === painting.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ ...painting, quantity: 1 });
    }
    this.saveToStorage();
  }

  removeItem(id: string) {
    this.items = this.items.filter(item => item.id !== id);
    this.saveToStorage();
  }

  updateQuantity(id: string, quantity: number) {
    const item = this.items.find(item => item.id === id);
    if (item) {
      item.quantity = Math.max(0, quantity);
      if (item.quantity === 0) {
        this.removeItem(id);
      } else {
        this.saveToStorage();
      }
    }
  }

  clear() {
    this.items = [];
    this.saveToStorage();
  }

  getTotalPrice() {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach(listener => listener());
  }
}

export const cartStore = new CartStore();
