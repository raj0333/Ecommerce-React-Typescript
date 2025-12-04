import { makeAutoObservable, runInAction } from "mobx";
import { CartItem, Product } from "../types/Product";

class CartStore {
  items: CartItem[] = [];

  constructor() {
    makeAutoObservable(this);
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem("cart");
      if (stored) {
        runInAction(() => {
          this.items = JSON.parse(stored);
        });
      }
    } catch (error) {
      console.error("Error loading cart from storage:", error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem("cart", JSON.stringify(this.items));
    } catch (error) {
      console.error("Error saving cart to storage:", error);
    }
  }

  addToCart(product: Product) {
    const existingItem = this.items.find(
      (item) => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({ product, quantity: 1 });
    }

    this.saveToStorage();
  }

  get totalItems(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  get totalPrice(): number {
    return this.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }

  get isEmpty(): boolean {
    return this.items.length === 0;
  }
}

export const cartStore = new CartStore();
