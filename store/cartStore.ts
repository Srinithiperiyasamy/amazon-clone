import { create } from 'zustand';
import axios from 'axios';

export interface Product {
  id: string;
  label: string;
  slug: string;
  image: string;
  price: number | null;
  mrp: number | null;
}

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  product: Product;
}

interface CartState {
  items: CartItem[];
  loading: boolean;
  fetchCart: () => Promise<void>;
  clearCart: () => void;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  removeFromCart: (id: string) => Promise<void>;
  getCartCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  loading: false,
  clearCart: () => set({ items: [], loading: false }),

  fetchCart: async () => {
    set({ loading: true });
    try {
      const res = await axios.get('/api/cart');
      set({ items: res.data });
    } catch (error) {
      if (!axios.isAxiosError(error) || error.response?.status !== 401) {
        console.error('Failed to fetch cart', error);
      }
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        set({ items: [] });
      }
    } finally {
      set({ loading: false });
    }
  },

  addToCart: async (productId: string, quantity = 1) => {
    try {
      const res = await axios.post('/api/cart', { productId, quantity });
      const addedItem = res.data;
      
      set((state) => {
        const existingIndex = state.items.findIndex(item => item.id === addedItem.id);
        if (existingIndex !== -1) {
          const newItems = [...state.items];
          newItems[existingIndex] = addedItem;
          return { items: newItems };
        } else {
          return { items: [...state.items, addedItem] };
        }
      });
    } catch (error) {
      if (!axios.isAxiosError(error) || error.response?.status !== 401) {
        console.error('Failed to add to cart', error);
      }
      throw error;
    }
  },

  updateQuantity: async (id: string, quantity: number) => {
    try {
      const res = await axios.put('/api/cart', { id, quantity });
      set((state) => ({
        items: state.items.map(item => item.id === id ? res.data : item)
      }));
    } catch (error) {
      console.error('Failed to update quantity', error);
      throw error;
    }
  },

  removeFromCart: async (id: string) => {
    try {
      await axios.delete(`/api/cart?id=${id}`);
      set((state) => ({
        items: state.items.filter(item => item.id !== id)
      }));
    } catch (error) {
      console.error('Failed to remove from cart', error);
      throw error;
    }
  },

  getCartCount: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  }
}));
