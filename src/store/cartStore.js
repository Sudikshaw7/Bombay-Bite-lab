import { create } from 'zustand'

export const useCartStore = create((set, get) => ({
  items: [],

  addItem: (dish) => {
    const existing = get().items.find(i => i.id === dish.id)
    if (existing) {
      set(state => ({
        items: state.items.map(i =>
          i.id === dish.id ? { ...i, qty: i.qty + 1 } : i
        )
      }))
    } else {
      set(state => ({ items: [...state.items, { ...dish, qty: 1 }] }))
    }
  },

  removeItem: (id) =>
    set(state => ({ items: state.items.filter(i => i.id !== id) })),

  updateQty: (id, qty) => {
    if (qty < 1) return get().removeItem(id)
    set(state => ({
      items: state.items.map(i => i.id === id ? { ...i, qty } : i)
    }))
  },

  clearCart: () => set({ items: [] }),

  total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),

  count: () => get().items.reduce((sum, i) => sum + i.qty, 0),
}))
