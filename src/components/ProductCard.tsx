import React, { Component } from "react";
import { Link } from "react-router-dom";
import { Product } from "../types/Product";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index: number;
}

const MotionLink = motion(Link);

class ProductCard extends Component<ProductCardProps> {
  render() {
    const { product, index } = this.props;

    return (
      <MotionLink
        to={`/product/${product.id}/details`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="product-card block group"
        style={{ display: "block" }}
      >
        <div className="product-image-container">
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
            loading="lazy"
          />
        </div>
        <div
          style={{
            padding: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          <span className="category-badge" style={{ alignSelf: "flex-start" }}>
            {product.category}
          </span>
          <h3
            style={{
              fontSize: "0.95rem",
              fontWeight: 600,
              lineHeight: 1.4,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              minHeight: "2.8em",
            }}
            className="text-card-foreground group-hover:text-primary transition-colors"
          >
            {product.title}
          </h3>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
            }}
          >
            <Star
              style={{
                width: "0.875rem",
                height: "0.875rem",
                fill: "hsl(45, 93%, 47%)",
                color: "hsl(45, 93%, 47%)",
              }}
            />
            <span
              style={{ fontSize: "0.875rem", fontWeight: 500 }}
              className="text-foreground"
            >
              {product.rating.rate}
            </span>
            <span
              style={{ fontSize: "0.75rem" }}
              className="text-muted-foreground"
            >
              ({product.rating.count})
            </span>
          </div>
          <p className="price-tag" style={{ marginTop: "0.25rem" }}>
            ${product.price.toFixed(2)}
          </p>
        </div>
      </MotionLink>
    );
  }
}

export default ProductCard;
