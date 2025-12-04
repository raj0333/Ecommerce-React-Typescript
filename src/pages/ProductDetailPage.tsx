import React, { Component } from "react";
import { useParams } from "react-router-dom";
import ProductDetail from "./ProductDetail";

// Wrapper to use hooks with class component
function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  return <ProductDetail productId={id || "1"} />;
}

export default ProductDetailPage;
