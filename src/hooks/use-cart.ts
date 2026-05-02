import { useState, useEffect } from "react";
import { cartStore, CartItem } from "@/lib/cart-store";
import { Painting } from "@/data/paintings";

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(cartStore.getItems());
  const [totalPrice, setTotalPrice] = useState(cartStore.getTotalPrice());
  const [itemCount, setItemCount] = useState(cartStore.getItemCount());

  useEffect(() => {
    const unsubscribe = cartStore.subscribe(() => {
      setItems([...cartStore.getItems()]);
      setTotalPrice(cartStore.getTotalPrice());
      setItemCount(cartStore.getItemCount());
    });
    return unsubscribe;
  }, []);

  return {
    items,
    totalPrice,
    itemCount,
    addItem: (painting: Painting) => cartStore.addItem(painting),
    removeItem: (id: string) => cartStore.removeItem(id),
    updateQuantity: (id: string, quantity: number) => cartStore.updateQuantity(id, quantity),
    clearCart: () => cartStore.clear(),
  };
}
