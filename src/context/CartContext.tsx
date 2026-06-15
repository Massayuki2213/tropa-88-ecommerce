import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import {
  initialCart,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_COST,
  brl,
  type CartItem,
  type Product,
} from '../data/products';

type CartContextValue = {
  items: CartItem[];
  cartCount: number;
  subtotal: number;
  frete: number;
  total: number;
  freteHint: string;
  empty: boolean;
  addItem: (product: Product) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(initialCart);

  const addItem = (product: Product) =>
    setItems((prev) => {
      const existing = prev.find((it) => it.id === product.id);
      if (existing) {
        return prev.map((it) => (it.id === product.id ? { ...it, qty: it.qty + 1 } : it));
      }
      return [
        ...prev,
        { id: product.id, name: product.name, variant: product.cat, price: product.price, qty: 1, img: product.img },
      ];
    });

  const inc = (id: string) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it)));

  const dec = (id: string) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, qty: Math.max(1, it.qty - 1) } : it)));

  const remove = (id: string) => setItems((prev) => prev.filter((it) => it.id !== id));

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((a, it) => a + it.price * it.qty, 0);
    const frete = items.length === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    return {
      items,
      cartCount: items.reduce((a, it) => a + it.qty, 0),
      subtotal,
      frete,
      total: subtotal + frete,
      empty: items.length === 0,
      freteHint:
        subtotal >= FREE_SHIPPING_THRESHOLD
          ? 'Frete grátis aplicado — acima de R$ 399'
          : 'Faltam ' + brl(FREE_SHIPPING_THRESHOLD - subtotal) + ' para o frete grátis',
      addItem,
      inc,
      dec,
      remove,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve ser usado dentro de <CartProvider>');
  return ctx;
}
