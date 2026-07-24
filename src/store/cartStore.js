import { create } from "zustand";

const useCartStore = create((set, get) => ({
  items: [],

  addToCart: (product, quantity = 1, extras = [], notes = "") => {
    set((state) => {
      const existingIndex = state.items.findIndex(
        (item) => item.id === product.id && JSON.stringify(item.extras) === JSON.stringify(extras) && item.notes === notes
      );
      if (existingIndex >= 0) {
        const updated = [...state.items];
        updated[existingIndex] = { ...updated[existingIndex], quantity: updated[existingIndex].quantity + quantity };
        return { items: updated };
      }
      return { items: [...state.items, { id: product.id, name: product.name, price: product.price, image: product.image, icon: product.icon, quantity, extras, notes, basePrice: product.price }] };
    });
  },

  removeFromCart: (index) => set((state) => ({ items: state.items.filter((_, i) => i !== index) })),

  increaseQuantity: (index) => set((state) => {
    const updated = [...state.items];
    updated[index] = { ...updated[index], quantity: updated[index].quantity + 1 };
    return { items: updated };
  }),

  decreaseQuantity: (index) => set((state) => {
    const updated = [...state.items];
    if (updated[index].quantity > 1) updated[index] = { ...updated[index], quantity: updated[index].quantity - 1 };
    return { items: updated };
  }),

  clearCart: () => set({ items: [] }),

  getItemTotal: (item) => {
    const extrasTotal = (item.extras || []).reduce((sum, e) => sum + (e.price || 0), 0);
    return (item.basePrice + extrasTotal) * item.quantity;
  },

  getSubtotal: () => get().items.reduce((sum, item) => {
    const extrasTotal = (item.extras || []).reduce((s, e) => s + (e.price || 0), 0);
    return sum + (item.basePrice + extrasTotal) * item.quantity;
  }, 0),

  getTotal: () => get().getSubtotal(),
  getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
}));

export default useCartStore;
