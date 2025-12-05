import React from 'react';
import { useProducts } from '@/context/ProductContext';
import ProductCard from './ProductCard';
import { Loader2 } from 'lucide-react';

const ProductGrid: React.FC = () => {
  const { products, loading, error } = useProducts();

  if (loading) {
    return (
      <div 
        className="flex items-center justify-center py-20"
        style={{ padding: '80px 0' }}
      >
        <Loader2 
          className="animate-spin text-primary" 
          style={{ width: '48px', height: '48px' }}
        />
      </div>
    );
  }

  if (error) {
    return (
      <div 
        className="text-center py-20"
        style={{ padding: '80px 0' }}
      >
        <p className="text-destructive" style={{ fontSize: '16px' }}>
          Error: {error}
        </p>
      </div>
    );
  }

  return (
    <div 
      className="grid gap-6"
      style={{
        display: 'grid',
        gap: '24px',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))'
      }}
    >
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
};

export default ProductGrid;
