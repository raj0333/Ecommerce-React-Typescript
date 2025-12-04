import React, { Component } from "react";
import { Link } from "react-router-dom";
import { observer } from "mobx-react";
import { ArrowLeft, Star, ShoppingCart, Check, Truck, Shield, Package } from "lucide-react";
import { Product } from "../types/Product";
import { fetchProductById } from "../services/api";
import { cartStore } from "../stores/CartStore";
import Header from "../components/Header";
import CartFooter from "../components/CartFooter";
import { motion, AnimatePresence } from "framer-motion";

interface ProductDetailProps {
  productId: string;
}

interface ProductDetailState {
  product: Product | null;
  loading: boolean;
  error: string | null;
  addedToCart: boolean;
}

class ProductDetailBase extends Component<ProductDetailProps, ProductDetailState> {
  constructor(props: ProductDetailProps) {
    super(props);
    this.state = {
      product: null,
      loading: true,
      error: null,
      addedToCart: false,
    };
  }

  async componentDidMount() {
    const { productId } = this.props;
    try {
      const product = await fetchProductById(parseInt(productId, 10));
      this.setState({ product, loading: false });
    } catch (error) {
      this.setState({
        error: "Failed to load product details.",
        loading: false,
      });
    }
  }

  handleAddToCart = () => {
    const { product } = this.state;
    if (product) {
      cartStore.addToCart(product);
      this.setState({ addedToCart: true });
      setTimeout(() => {
        this.setState({ addedToCart: false });
      }, 2000);
    }
  };

  renderSkeleton() {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "2rem",
        }}
        className="lg:grid-cols-2"
      >
        <div
          className="animate-pulse"
          style={{
            aspectRatio: "1",
            borderRadius: "1rem",
            backgroundColor: "hsl(var(--muted))",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div
            style={{
              height: "1rem",
              width: "6rem",
              borderRadius: "9999px",
              backgroundColor: "hsl(var(--muted))",
            }}
          />
          <div
            style={{
              height: "2rem",
              borderRadius: "0.5rem",
              backgroundColor: "hsl(var(--muted))",
            }}
          />
          <div
            style={{
              height: "1rem",
              width: "8rem",
              borderRadius: "0.5rem",
              backgroundColor: "hsl(var(--muted))",
            }}
          />
          <div
            style={{
              height: "6rem",
              borderRadius: "0.5rem",
              backgroundColor: "hsl(var(--muted))",
            }}
          />
        </div>
      </div>
    );
  }

  render() {
    const { product, loading, error, addedToCart } = this.state;

    return (
      <div
        style={{
          minHeight: "100vh",
          paddingBottom: "6rem",
        }}
        className="bg-background"
      >
        <Header />
        <main
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "2rem 1rem",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link
              to="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1.5rem",
                fontSize: "0.875rem",
                fontWeight: 500,
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft style={{ width: "1rem", height: "1rem" }} />
              Back to Products
            </Link>
          </motion.div>

          {loading ? (
            this.renderSkeleton()
          ) : error ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                textAlign: "center",
                padding: "4rem 1rem",
              }}
            >
              <p
                style={{
                  fontSize: "1.125rem",
                  marginBottom: "1rem",
                }}
                className="text-destructive"
              >
                {error}
              </p>
              <Link to="/" className="btn-primary">
                Back to Home
              </Link>
            </motion.div>
          ) : product ? (
            <div
              style={{
                display: "grid",
                // gridTemplateColumns: "1fr",
                gap: "3rem",
              }}
              className="lg:grid-cols-2"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{
                  borderRadius: "1rem",
                  overflow: "hidden",
                  border: "1px solid hsl(var(--border))",
                }}
                className="bg-card"
              >
                <div
                  style={{
                    aspectRatio: "1",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "2rem",
                  }}
                  className="bg-secondary/30"
                >
                  <motion.img
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    src={product.image}
                    alt={product.title}
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                }}
              >
                <span className="category-badge" style={{ alignSelf: "flex-start" }}>
                  {product.category}
                </span>

                <h1
                  style={{
                    fontSize: "clamp(1.5rem, 3vw, 2rem)",
                    fontWeight: 700,
                    lineHeight: 1.3,
                    letterSpacing: "-0.025em",
                  }}
                  className="text-foreground"
                >
                  {product.title}
                </h1>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.25rem",
                    }}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        style={{
                          width: "1.125rem",
                          height: "1.125rem",
                          fill:
                            i < Math.round(product.rating.rate)
                              ? "hsl(45, 93%, 47%)"
                              : "hsl(var(--muted))",
                          color:
                            i < Math.round(product.rating.rate)
                              ? "hsl(45, 93%, 47%)"
                              : "hsl(var(--muted))",
                        }}
                      />
                    ))}
                  </div>
                  <span
                    style={{ fontSize: "0.875rem", fontWeight: 500 }}
                    className="text-foreground"
                  >
                    {product.rating.rate}
                  </span>
                  <span
                    style={{ fontSize: "0.875rem" }}
                    className="text-muted-foreground"
                  >
                    ({product.rating.count} reviews)
                  </span>
                </div>

                <p
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 700,
                  }}
                  className="text-primary"
                >
                  ${product.price.toFixed(2)}
                </p>

                <p
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.7,
                  }}
                  className="text-muted-foreground"
                >
                  {product.description}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                    padding: "1rem",
                    borderRadius: "0.75rem",
                    border: "1px solid hsl(var(--border))",
                  }}
                  className="bg-secondary/30"
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                    }}
                  >
                    <Truck
                      style={{ width: "1.125rem", height: "1.125rem" }}
                      className="text-primary"
                    />
                    <span style={{ fontSize: "0.875rem" }} className="text-foreground">
                      Free shipping on orders over $50
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                    }}
                  >
                    <Shield
                      style={{ width: "1.125rem", height: "1.125rem" }}
                      className="text-primary"
                    />
                    <span style={{ fontSize: "0.875rem" }} className="text-foreground">
                      30-day money-back guarantee
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                    }}
                  >
                    <Package
                      style={{ width: "1.125rem", height: "1.125rem" }}
                      className="text-primary"
                    />
                    <span style={{ fontSize: "0.875rem" }} className="text-foreground">
                      In stock - ships within 24 hours
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={this.handleAddToCart}
                  disabled={addedToCart}
                  className="btn-primary"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.75rem",
                    width: "100%",
                    marginTop: "0.5rem",
                    cursor: addedToCart ? "default" : "pointer",
                    backgroundColor: addedToCart
                      ? "hsl(var(--success))"
                      : undefined,
                  }}
                >
                  <AnimatePresence mode="wait">
                    {addedToCart ? (
                      <motion.span
                        key="added"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                        }}
                      >
                        <Check style={{ width: "1.25rem", height: "1.25rem" }} />
                        Added to Cart!
                      </motion.span>
                    ) : (
                      <motion.span
                        key="add"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                        }}
                      >
                        <ShoppingCart
                          style={{ width: "1.25rem", height: "1.25rem" }}
                        />
                        Add to My Cart
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </motion.div>
            </div>
          ) : null}
        </main>
        <CartFooter />
      </div>
    );
  }
}

const ProductDetail = observer(ProductDetailBase);
export default ProductDetail;
