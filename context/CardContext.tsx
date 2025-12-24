import React, { createContext, useContext, useState } from "react";

/* ===================== TYPES ===================== */

export type Addon = {
  name: string;
  price: number;
};

export type BookingInfo = {
  step: number;
  completed: boolean;
  date?: string;
  time?: string;
  stylist?: any;
};

export type CartItem = {
  id: string;
  title: string;
  price: number;
  image?: any;
  qty: number;
  addons: Addon[];
  booking: BookingInfo;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (
    item: Omit<CartItem, "qty" | "booking"> & {
      booking?: Partial<BookingInfo>;
    }
  ) => void;
  updateCartItem: (
    id: string,
    data: Partial<CartItem>
  ) => void;
  increaseQty: (id: string) => void;
  decreaseQty: (id: string) => void;
  removeFromCart: (id: string) => void;
};

/* ===================== CONTEXT ===================== */

const CartContext = createContext<CartContextType | null>(
  null
);

/* ===================== PROVIDER ===================== */

export const CartProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  /* ---------- ADD TO CART ---------- */
  const addToCart = (
    item: Omit<CartItem, "qty" | "booking"> & {
      booking?: Partial<BookingInfo>;
    }
  ) => {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.id === item.id
      );

      if (existing) {
        return prev;
      }

      return [
        ...prev,
        {
          ...item,
          qty: 1,
          addons: item.addons ?? [],
          booking: {
            step: 1,
            completed: false,
            ...item.booking,
          },
        },
      ];
    });
  };

  /* ---------- UPDATE CART ITEM (CRITICAL) ---------- */
  const updateCartItem = (
    id: string,
    data: Partial<CartItem>
  ) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              ...data,
              booking: {
                ...item.booking,
                ...(data.booking || {}),
              },
            }
          : item
      )
    );
  };

  const increaseQty = (id: string) => {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: i.qty + 1 } : i
      )
    );
  };

  const decreaseQty = (id: string) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id
            ? { ...i, qty: i.qty - 1 }
            : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) =>
      prev.filter((i) => i.id !== id)
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateCartItem,
        increaseQty,
        decreaseQty,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

/* ===================== HOOK ===================== */

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }
  return ctx;
};
