import React, { Component } from "react";
import { observer } from "mobx-react";
import { ShoppingCart } from "lucide-react";
import { cartStore } from "../stores/CartStore";
import { motion, AnimatePresence } from "framer-motion";

interface CartFooterProps {}

interface CartFooterState {
  totalItems: number;
  totalPrice: number;
  isEmpty: boolean;
}

class CartFooterBase extends Component<CartFooterProps, CartFooterState> {
  private intervalId: NodeJS.Timeout | null = null;

  constructor(props: CartFooterProps) {
    super(props);
    this.state = {
      totalItems: cartStore.totalItems,
      totalPrice: cartStore.totalPrice,
      isEmpty: cartStore.isEmpty,
    };
  }

  componentDidMount() {
    // Poll for changes (simple approach for class components)
    this.intervalId = setInterval(() => {
      this.setState({
        totalItems: cartStore.totalItems,
        totalPrice: cartStore.totalPrice,
        isEmpty: cartStore.isEmpty,
      });
    }, 100);
  }

  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  render() {
    const { totalItems, totalPrice, isEmpty } = this.state;

    return (
      <AnimatePresence>
        {!isEmpty && (
          <motion.footer
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="cart-footer"
          >
            <div
              style={{
                maxWidth: "1280px",
                margin: "0 auto",
                padding: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "1rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ShoppingCart
                    style={{
                      width: "1.75rem",
                      height: "1.75rem",
                    }}
                    className="text-primary"
                  />
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="badge"
                    style={{
                      position: "absolute",
                      top: "-0.5rem",
                      right: "-0.75rem",
                      minWidth: "1.25rem",
                      height: "1.25rem",
                    }}
                  >
                    {totalItems}
                  </motion.span>
                </div>
                <div>
                  <p
                    style={{
                      fontSize: "0.875rem",
                    }}
                    className="text-muted-foreground"
                  >
                    {totalItems} {totalItems === 1 ? "item" : "items"} in cart
                  </p>
                  <p
                    style={{
                      fontSize: "0.75rem",
                    }}
                    className="text-muted-foreground"
                  >
                    Cart persisted in local storage
                  </p>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1.5rem",
                }}
              >
                <div style={{ textAlign: "right" }}>
                  <p
                    style={{
                      fontSize: "0.75rem",
                    }}
                    className="text-muted-foreground"
                  >
                    Total Amount
                  </p>
                  <motion.p
                    key={totalPrice}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 700,
                    }}
                    className="text-primary"
                  >
                    ${totalPrice.toFixed(2)}
                  </motion.p>
                </div>
              </div>
            </div>
          </motion.footer>
        )}
      </AnimatePresence>
    );
  }
}

const CartFooter = observer(CartFooterBase);
export default CartFooter;
