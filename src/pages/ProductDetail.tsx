import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '@/context/ProductContext';
import { useCart } from '@/context/CartContext';
import CartFooter from '@/components/CartFooter';
import { ArrowLeft, Star, ShoppingCart, Check, Loader2 } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getProductById, loading } = useProducts();
  const { addToCart, totalItems } = useCart();
  const [added, setAdded] = useState(false);

  const product = id ? getProductById(parseInt(id)) : undefined;

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  if (loading) {
    return (
      <div 
        className="min-h-screen bg-background flex items-center justify-center"
        style={{ minHeight: '100vh' }}
      >
        <Loader2 
          className="animate-spin text-primary" 
          style={{ width: '48px', height: '48px' }}
        />
      </div>
    );
  }

  if (!product) {
    return (
      <div 
        className="min-h-screen bg-background flex flex-col items-center justify-center"
        style={{ minHeight: '100vh', padding: '20px' }}
      >
        <h2 
          className="font-serif text-foreground mb-4"
          style={{ fontSize: '24px', marginBottom: '16px' }}
        >
          Product Not Found
        </h2>
        <Link 
          to="/"
          className="text-primary hover:underline"
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft style={{ width: '20px', height: '20px' }} />
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-background"
      style={{ 
        minHeight: '100vh',
        paddingBottom: totalItems > 0 ? '100px' : '40px'
      }}
    >
      {/* Back Navigation */}
      <header 
        style={{
          padding: '16px',
          borderBottom: '1px solid hsl(var(--border))'
        }}
      >
        <div 
          className="container mx-auto"
          style={{ maxWidth: '1400px', margin: '0 auto' }}
        >
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px',
              fontSize: '14px'
            }}
          >
            <ArrowLeft style={{ width: '20px', height: '20px' }} />
            Back to Products
          </Link>
        </div>
      </header>

      {/* Product Content */}
      <main 
        className="container mx-auto animate-fade-in"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '40px 16px'
        }}
      >
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px',
            alignItems: 'start'
          }}
        >
          {/* Product Image */}
          <div 
            className="animate-scale-in"
            style={{
              backgroundColor: 'hsl(var(--secondary) / 0.3)',
              borderRadius: '16px',
              padding: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              aspectRatio: '1',
              maxHeight: '500px'
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain'
              }}
            />
          </div>

          {/* Product Info */}
          <div className="animate-slide-up" style={{ opacity: 0, animationDelay: '0.1s' }}>
            <p 
              className="text-primary uppercase tracking-wider"
              style={{ 
                fontSize: '12px', 
                letterSpacing: '0.1em',
                marginBottom: '12px',
                fontWeight: 500
              }}
            >
              {product.category}
            </p>
            
            <h1 
              className="font-serif text-foreground"
              style={{
                fontSize: 'clamp(24px, 4vw, 36px)',
                fontWeight: 500,
                marginBottom: '16px',
                lineHeight: 1.3,
                fontFamily: "'Playfair Display', serif"
              }}
            >
              {product.title}
            </h1>

            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                marginBottom: '24px'
              }}
            >
              <Star 
                className="text-primary fill-primary" 
                style={{ width: '18px', height: '18px' }}
              />
              <span className="text-foreground" style={{ fontSize: '15px', fontWeight: 500 }}>
                {product.rating.rate}
              </span>
              <span className="text-muted-foreground" style={{ fontSize: '14px' }}>
                ({product.rating.count} reviews)
              </span>
            </div>

            <p 
              className="text-foreground"
              style={{
                fontSize: '32px',
                fontWeight: 600,
                marginBottom: '24px'
              }}
            >
              ${product.price.toFixed(2)}
            </p>

            <p 
              className="text-muted-foreground"
              style={{
                fontSize: '15px',
                lineHeight: 1.7,
                marginBottom: '32px'
              }}
            >
              {product.description}
            </p>

            <button
              onClick={handleAddToCart}
              disabled={added}
              className="btn-primary"
              style={{
                width: '100%',
                maxWidth: '320px',
                padding: '16px 32px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                cursor: 'pointer',
                border: 'none',
                background: added 
                  ? 'hsl(142 71% 45%)' 
                  : 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(35 90% 60%) 100%)',
                color: 'hsl(var(--primary-foreground))',
                transition: 'all 0.3s ease'
              }}
            >
              {added ? (
                <>
                  <Check style={{ width: '20px', height: '20px' }} />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart style={{ width: '20px', height: '20px' }} />
                  Add to My Cart
                </>
              )}
            </button>
          </div>
        </div>
      </main>

      {/* Cart Footer */}
      <CartFooter />
    </div>
  );
};

export default ProductDetail;
