import React, { useState, useRef, useEffect } from 'react';
import { useProducts } from '@/context/ProductContext';
import { ChevronDown, Check } from 'lucide-react';

const CategoryFilter: React.FC = () => {
  const { categories, selectedCategory, setSelectedCategory } = useProducts();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (category: string | null) => {
    setSelectedCategory(category);
    setIsOpen(false);
  };

  const displayValue = selectedCategory 
    ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)
    : 'All Categories';

  return (
    <div 
      className="animate-fade-in"
      style={{ marginBottom: '32px' }}
      ref={dropdownRef}
    >
      <label 
        className="text-muted-foreground"
        style={{ 
          fontSize: '13px', 
          fontWeight: 500,
          display: 'block',
          marginBottom: '8px'
        }}
      >
        Filter by Category
      </label>
      
      <div style={{ position: 'relative', width: '100%', maxWidth: '280px' }}>
        {/* Dropdown Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: '100%',
            padding: '12px 16px',
            borderRadius: '10px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            border: '1px solid hsl(var(--border))',
            backgroundColor: 'hsl(var(--card))',
            color: 'hsl(var(--foreground))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            textTransform: 'capitalize',
            boxShadow: isOpen ? 'var(--shadow-soft)' : 'none'
          }}
        >
          <span>{displayValue}</span>
          <ChevronDown 
            style={{ 
              width: '18px', 
              height: '18px',
              transition: 'transform 0.2s ease',
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              color: 'hsl(var(--muted-foreground))'
            }}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div 
            style={{
              // position: 'absolute',
              top: 'calc(100% + 6px)',
              left: 0,
              right: 0,
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '10px',
              boxShadow: 'var(--shadow-hover)',
              zIndex: 50,
              overflow: 'hidden',
              animation: 'scaleIn 0.15s ease-out'
            }}
          >
            <ul style={{ padding: '6px', margin: 0, listStyle: 'none' }}>
              {/* All Categories Option */}
              <li>
                <button
                  onClick={() => handleSelect(null)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    border: 'none',
                    backgroundColor: selectedCategory === null 
                      ? 'hsl(var(--secondary))' 
                      : 'transparent',
                    color: 'hsl(var(--foreground))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    transition: 'background-color 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedCategory !== null) {
                      e.currentTarget.style.backgroundColor = 'hsl(var(--muted))';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedCategory !== null) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <span>All Categories</span>
                  {selectedCategory === null && (
                    <Check style={{ width: '16px', height: '16px', color: 'hsl(var(--primary))' }} />
                  )}
                </button>
              </li>

              {/* Divider */}
              <li 
                style={{ 
                  height: '1px', 
                  backgroundColor: 'hsl(var(--border))', 
                  margin: '6px 0' 
                }} 
              />

              {/* Category Options */}
              {categories.map((category) => (
                <li key={category}>
                  <button
                    onClick={() => handleSelect(category)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      border: 'none',
                      backgroundColor: selectedCategory === category 
                        ? 'hsl(var(--secondary))' 
                        : 'transparent',
                      color: 'hsl(var(--foreground))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                      textTransform: 'capitalize',
                      transition: 'background-color 0.15s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (selectedCategory !== category) {
                        e.currentTarget.style.backgroundColor = 'hsl(var(--muted))';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedCategory !== category) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }
                    }}
                  >
                    <span>{category}</span>
                    {selectedCategory === category && (
                      <Check style={{ width: '16px', height: '16px', color: 'hsl(var(--primary))' }} />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryFilter;
