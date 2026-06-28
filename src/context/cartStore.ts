// src/context/cartStore.ts
import { atom, map } from 'nanostores';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
}

// Átomo para controlar la visibilidad del drawer lateral
export const isCartOpen = atom(false);

// Mapa reactivo para gestionar los elementos del carrito
export const cartItems = map<Record<string, CartItem>>({});

// Funciones auxiliares para interactuar con el estado desde JavaScript Vanilla
export function addCartItem({ id, title, price }: Omit<CartItem, 'quantity'>) {
  const existing = cartItems.get()[id];
  if (existing) {
    cartItems.setKey(id, {
      ...existing,
      quantity: existing.quantity + 1
    });
  } else {
    cartItems.setKey(id, { id, title, price, quantity: 1 });
  }
}

export function removeCartItem(id: string) {
  const existing = cartItems.get()[id];
  if (!existing) return;

  if (existing.quantity > 1) {
    cartItems.setKey(id, {
      ...existing,
      quantity: existing.quantity - 1
    });
  } else {
    // Si la cantidad llega a 0, removemos la clave del mapa
    const currentCart = { ...cartItems.get() };
    delete currentCart[id];
    cartItems.set(currentCart);
  }
}