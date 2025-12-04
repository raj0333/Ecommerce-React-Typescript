import React, { Component } from "react";
import { Product } from "../types/Product";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  loading: boolean;
}

class ProductGrid extends Component<ProductGridProps> {
  renderSkeleton() {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="product-card animate-pulse"
            style={{ overflow: "hidden" }}
          >
            <div
              style={{ aspectRatio: "1", backgroundColor: "hsl(var(--muted))" }}
            />
            <div style={{ padding: "1rem" }}>
              <div
                style={{
                  height: "0.75rem",
                  width: "4rem",
                  backgroundColor: "hsl(var(--muted))",
                  borderRadius: "9999px",
                  marginBottom: "0.75rem",
                }}
              />
              <div
                style={{
                  height: "1rem",
                  backgroundColor: "hsl(var(--muted))",
                  borderRadius: "0.25rem",
                  marginBottom: "0.5rem",
                }}
              />
              <div
                style={{
                  height: "1rem",
                  width: "75%",
                  backgroundColor: "hsl(var(--muted))",
                  borderRadius: "0.25rem",
                  marginBottom: "0.75rem",
                }}
              />
              <div
                style={{
                  height: "1.5rem",
                  width: "5rem",
                  backgroundColor: "hsl(var(--muted))",
                  borderRadius: "0.25rem",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  render() {
    const { products, loading } = this.props;

    if (loading) {
      return this.renderSkeleton();
    }

    if (products.length === 0) {
      return (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 1rem",
          }}
          className="text-muted-foreground"
        >
          <p style={{ fontSize: "1.125rem" }}>No products found</p>
        </div>
      );
    }

    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    );
  }
}

export default ProductGrid;
