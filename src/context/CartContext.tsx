import React, { createContext, Component, ReactNode } from "react";
import { cartStore } from "../stores/CartStore";

interface CartContextType {
  store: typeof cartStore;
}

export const CartContext = createContext<CartContextType>({
  store: cartStore,
});

interface CartProviderProps {
  children: ReactNode;
}

interface CartProviderState {}

export class CartProvider extends Component<CartProviderProps, CartProviderState> {
  render() {
    return (
      <CartContext.Provider value={{ store: cartStore }}>
        {this.props.children}
      </CartContext.Provider>
    );
  }
}
