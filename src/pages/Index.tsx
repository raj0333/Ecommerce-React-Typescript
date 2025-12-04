import React, { Component } from "react";
import { fetchAllProducts, fetchCategories, fetchProductsByCategory } from "../services/api";
import { Product } from "../types/Product";
import ProductGrid from "../components/ProductGrid";
import Header from "../components/Header";
import CartFooter from "../components/CartFooter";
import CategoryFilter from "../components/CategoryFilter";
import { motion } from "framer-motion";
import { Filter } from "lucide-react";

interface HomePageState {
  products: Product[];
  categories: string[];
  selectedCategory: string | null;
  loading: boolean;
  categoriesLoading: boolean;
  error: string | null;
}

class HomePage extends Component<{}, HomePageState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      products: [],
      categories: [],
      selectedCategory: null,
      loading: true,
      categoriesLoading: true,
      error: null,
    };
  }

  async componentDidMount() {
    await Promise.all([this.loadProducts(), this.loadCategories()]);
  }

  loadProducts = async () => {
    try {
      this.setState({ loading: true, error: null });
      const products = await fetchAllProducts();
      this.setState({ products, loading: false });
    } catch (error) {
      this.setState({
        error: "Failed to load products. Please try again.",
        loading: false,
      });
    }
  };

  loadCategories = async () => {
    try {
      const categories = await fetchCategories();
      this.setState({ categories, categoriesLoading: false });
    } catch (error) {
      console.error("Failed to load categories:", error);
      this.setState({ categoriesLoading: false });
    }
  };

  handleCategoryChange = async (category: string | null) => {
    this.setState({ selectedCategory: category, loading: true, error: null });

    try {
      let products: Product[];
      if (category) {
        products = await fetchProductsByCategory(category);
      } else {
        products = await fetchAllProducts();
      }
      this.setState({ products, loading: false });
    } catch (error) {
      this.setState({
        error: "Failed to load products. Please try again.",
        loading: false,
      });
    }
  };

  render() {
    const { products, categories, selectedCategory, loading, categoriesLoading, error } = this.state;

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
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: "1.5rem" }}
          >
            <h1
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                marginBottom: "0.5rem",
              }}
              className="text-foreground"
            >
              Discover Products
            </h1>
            <p
              style={{
                fontSize: "1rem",
              }}
              className="text-muted-foreground"
            >
              Explore our curated collection of quality products
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent:"flex-end",
              gap: "1rem",
              marginBottom: "2rem",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <Filter
                style={{ width: "1.125rem", height: "1.125rem" }}
                className="text-muted-foreground"
              />
              <span
                style={{ fontSize: "0.875rem", fontWeight: 500 }}
                className="text-muted-foreground"
              >
                Filter by:
              </span>
            </div>
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={this.handleCategoryChange}
              loading={categoriesLoading}
            />
            {selectedCategory && (
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  fontSize: "0.875rem",
                }}
                className="text-muted-foreground"
              >
                Showing {products.length} {products.length === 1 ? "product" : "products"}
              </motion.span>
            )}
          </motion.div>

          {error ? (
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
              <button
                onClick={() => {
                  if (selectedCategory) {
                    this.handleCategoryChange(selectedCategory);
                  } else {
                    this.loadProducts();
                  }
                }}
                className="btn-primary"
              >
                Try Again
              </button>
            </motion.div>
          ) : (
            <ProductGrid products={products} loading={loading} />
          )}
        </main>
        <CartFooter />
      </div>
    );
  }
}

export default HomePage;
