import React from 'react';
import { useCart } from '@/context/CartContext';
import { ShoppingBag } from 'lucide-react';

const CartFooter: React.FC = () => {
  const { totalItems, totalPrice } = useCart();

  if (totalItems === 0) return null;

  return (
    <div 
      className="cart-footer animate-slide-up"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'hsl(var(--card))',
        borderTop: '1px solid hsl(var(--border))',
        zIndex: 50
      }}
    >
      <div 
        className="container mx-auto"
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div 
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <ShoppingBag 
              className="text-primary" 
              style={{ width: '24px', height: '24px' }}
            />
            <span 
              className="animate-cart-bounce"
              style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                backgroundColor: 'hsl(var(--primary))',
                color: 'hsl(var(--primary-foreground))',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 600
              }}
            >
              {totalItems}
            </span>
          </div>
          <span 
            className="text-muted-foreground"
            style={{ fontSize: '14px' }}
          >
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in cart
          </span>
        </div>
        
        <div style={{ textAlign: 'right' }}>
          <p 
            className="text-muted-foreground"
            style={{ fontSize: '12px', marginBottom: '2px' }}
          >
            Total
          </p>
          <p 
            className="text-foreground font-semibold"
            style={{ fontSize: '20px', fontWeight: 600 }}
          >
            ${totalPrice.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartFooter;
