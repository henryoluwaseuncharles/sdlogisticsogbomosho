import { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { MenuItem } from "@/data/restaurants";
import { getCartLineTotal, type CartAddOn, type CartItem } from "@/lib/cart";

export type { CartAddOn, CartItem } from "@/lib/cart";

interface AddItemOptions {
  quantity?: number;
  addOns?: CartAddOn[];
  bundleId?: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem, restaurantId: string, options?: AddItemOptions) => void;
  removeItem: (lineId: string) => void;
  removeVendor: (restaurantId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  totalItems: number;
  totalPrice: number;
  clearCart: () => void;
}

let lineSeq = 0;
const getLineId = () => `line_${Date.now()}_${++lineSeq}`;

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((item: MenuItem, restaurantId: string, options: AddItemOptions = {}) => {
    const addOns = (options.addOns ?? []).filter((addOn) => addOn.quantity > 0);
    const quantity = options.quantity && options.quantity > 0 ? options.quantity : 1;
    const lineId = getLineId();
    const bundleId = options.bundleId ?? lineId;

    setItems((prev) => [...prev, { ...item, quantity, restaurantId, lineId, addOns, bundleId }]);
  }, []);

  const removeItem = useCallback((lineId: string) => {
    setItems((prev) => prev.filter((i) => i.lineId !== lineId));
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.lineId !== lineId));
    } else {
      setItems((prev) => prev.map((i) => (i.lineId === lineId ? { ...i, quantity } : i)));
    }
  }, []);

  const removeVendor = useCallback((restaurantId: string) => {
    setItems((prev) => prev.filter((i) => i.restaurantId !== restaurantId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + getCartLineTotal(i), 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        removeVendor,
        updateQuantity,
        totalItems,
        totalPrice,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
