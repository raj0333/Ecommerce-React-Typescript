import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '@/types/product';

interface ProductContextType {
  products: Product[];
  categories: string[];
  selectedCategory: string | null;
  loading: boolean;
  error: string | null;
  getProductById: (id: number) => Product | undefined;
  setSelectedCategory: (category: string | null) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products/categories');
        if (!response.ok) throw new Error('Failed to fetch categories');
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch all products on mount
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setAllProducts(data);
        setProducts(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchAllProducts();
  }, []);

  // Fetch products by category when filter changes
  useEffect(() => {
    const fetchProductsByCategory = async () => {
      if (selectedCategory === null) {
        setProducts(allProducts);
        return;
      }

      try {
        setLoading(true);
        const response = await fetch(
          `https://fakestoreapi.com/products/category/${encodeURIComponent(selectedCategory)}`
        );
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setProducts(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    if (allProducts.length > 0) {
      fetchProductsByCategory();
    }
  }, [selectedCategory, allProducts]);

  const getProductById = (id: number): Product | undefined => {
    return allProducts.find(product => product.id === id);
  };

  return (
    <ProductContext.Provider 
      value={{ 
        products, 
        categories, 
        selectedCategory, 
        loading, 
        error, 
        getProductById, 
        setSelectedCategory 
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
