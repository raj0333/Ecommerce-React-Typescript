import React from 'react';
import ProductGrid from '@/components/ProductGrid';
import CartFooter from '@/components/CartFooter';
import CategoryFilter from '@/components/CategoryFilter';
import { useCart } from '@/context/CartContext';
import { useProducts } from '@/context/ProductContext';
import { ShoppingBag } from 'lucide-react';

const Index: React.FC = () => {
  const { totalItems } = useCart();
  const { selectedCategory } = useProducts();

  return (
    <div 
      className="min-h-screen bg-background"
      style={{ 
        minHeight: '100vh',
        paddingBottom: totalItems > 0 ? '100px' : '40px'
      }}
    >
      {/* Header */}
      <header 
        style={{
          padding: '24px 16px',
          borderBottom: '1px solid hsl(var(--border))'
        }}
      >
        <div 
          className="container mx-auto"
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <h1 
            className="font-serif text-foreground"
            style={{ 
              fontSize: '28px', 
              fontWeight: 600,
              fontFamily: "'Playfair Display', serif"
            }}
          >
            StyleStore
          </h1>
          
          <div style={{ position: 'relative' }}>
            <ShoppingBag 
              className="text-foreground"
              style={{ width: '24px', height: '24px' }}
            />
            {totalItems > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  backgroundColor: 'hsl(var(--primary))',
                  color: 'hsl(var(--primary-foreground))',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 600
                }}
              >
                {totalItems}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="animate-fade-in"
        style={{
          padding: '48px 16px',
          textAlign: 'center',
          background: 'linear-gradient(180deg, hsl(var(--secondary)) 0%, hsl(var(--background)) 100%)'
        }}
      >
        <h2 
          className="font-serif text-foreground"
          style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 500,
            marginBottom: '16px',
            fontFamily: "'Playfair Display', serif"
          }}
        >
          Discover Our Collection
        </h2>
        <p 
          className="text-muted-foreground"
          style={{
            fontSize: '16px',
            maxWidth: '500px',
            margin: '0 auto'
          }}
        >
          {selectedCategory 
            ? `Browsing ${selectedCategory}` 
            : 'Curated products for your lifestyle'}
        </p>
      </section>

      {/* Products */}
      <main 
        className="container mx-auto"
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '40px 16px'
        }}
      >
        <CategoryFilter />
        <ProductGrid />
      </main>

      {/* Cart Footer */}
      <CartFooter />
    </div>
  );
};

export default Index;
