import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types/product';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  return (
    <Link 
      to={`/product/${product.id}/details`}
      className="product-card block animate-slide-up"
      style={{ 
        animationDelay: `${index * 0.05}s`,
        opacity: 0
      }}
    >
      <div 
        className="aspect-square bg-secondary/30 p-4 flex items-center justify-center"
        style={{ minHeight: '200px' }}
      >
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
          style={{ maxHeight: '180px' }}
          loading="lazy"
        />
      </div>
      
      <div className="p-4" style={{ padding: '16px' }}>
        <p 
          className="text-xs uppercase tracking-wider text-muted-foreground mb-2"
          style={{ fontSize: '11px', letterSpacing: '0.05em', marginBottom: '8px' }}
        >
          {product.category}
        </p>
        
        <h3 
          className="font-medium text-foreground mb-2 line-clamp-2"
          style={{ 
            fontSize: '14px', 
            lineHeight: '1.4',
            marginBottom: '8px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {product.title}
        </h3>
        
        <div 
          className="flex items-center gap-1 mb-3"
          style={{ gap: '4px', marginBottom: '12px' }}
        >
          <Star 
            className="text-primary fill-primary" 
            style={{ width: '14px', height: '14px' }}
          />
          <span 
            className="text-sm text-muted-foreground"
            style={{ fontSize: '13px' }}
          >
            {product.rating.rate} ({product.rating.count})
          </span>
        </div>
        
        <p 
          className="text-lg font-semibold text-foreground"
          style={{ fontSize: '18px', fontWeight: 600 }}
        >
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
