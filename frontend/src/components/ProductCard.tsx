'use client';

import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, isLoading } = useCart();
  const { isAuthenticated } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      window.location.href = '/auth/login';
      return;
    }

    setIsAdding(true);
    try {
      await addToCart(product.id, 1);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    } finally {
      setIsAdding(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      CLOTHING: '#ec4899',
      ELECTRONICS: '#3b82f6',
      HOME_DECOR: '#f59e0b',
      BOOKS: '#10b981',
      SPORTS: '#ef4444',
      BEAUTY: '#d946ef',
      TOYS: '#f97316',
      GROCERY: '#22c55e',
      JEWELRY: '#eab308',
      FOOTWEAR: '#8b5cf6',
      OTHER: '#6b7280',
    };
    return colors[category] || colors.OTHER;
  };

  return (
    <>
      <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
        <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Image Container */}
          <div style={{
            position: 'relative',
            aspectRatio: '1',
            overflow: 'hidden',
            backgroundColor: 'var(--secondary)',
          }}>
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.3s ease',
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            ) : (
              <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                color: 'var(--muted-foreground)',
              }}>
                📦
              </div>
            )}
            
            {/* Category Badge */}
            <span style={{
              position: 'absolute',
              top: '0.75rem',
              left: '0.75rem',
              padding: '0.25rem 0.75rem',
              backgroundColor: getCategoryColor(product.category),
              color: 'white',
              borderRadius: '9999px',
              fontSize: '0.625rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              {product.category.replace('_', ' ')}
            </span>

            {/* Stock Badge */}
            {product.stock <= 5 && product.stock > 0 && (
              <span style={{
                position: 'absolute',
                top: '0.75rem',
                right: '0.75rem',
                padding: '0.25rem 0.75rem',
                backgroundColor: 'var(--warning)',
                color: 'white',
                borderRadius: '9999px',
                fontSize: '0.625rem',
                fontWeight: 600,
              }}>
                Only {product.stock} left
              </span>
            )}

            {product.stock === 0 && (
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <span style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: 'var(--error)',
                  color: 'white',
                  borderRadius: 'var(--radius)',
                  fontWeight: 600,
                }}>
                  Out of Stock
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div style={{
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
          }}>
            {/* Brand */}
            {product.brand && (
              <span style={{
                fontSize: '0.75rem',
                color: 'var(--muted-foreground)',
                fontWeight: 500,
                marginBottom: '0.25rem',
              }}>
                {product.brand}
              </span>
            )}

            {/* Name */}
            <h3 style={{
              fontSize: '0.9375rem',
              fontWeight: 600,
              color: 'var(--foreground)',
              marginBottom: '0.5rem',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.4,
            }}>
              {product.name}
            </h3>

            {/* Price */}
            <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
              <span className="price">{formatPrice(product.price)}</span>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0 || isAdding}
              className="btn btn-primary"
              style={{
                marginTop: '0.75rem',
                width: '100%',
                opacity: product.stock === 0 ? 0.5 : 1,
                cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              {isAdding ? (
                <span className="animate-pulse">Adding...</span>
              ) : product.stock === 0 ? (
                'Out of Stock'
              ) : (
                <>🛒 Add to Cart</>
              )}
            </button>
          </div>
        </div>
      </Link>

      {/* Toast Notification */}
      {showToast && (
        <div className="toast" style={{
          backgroundColor: 'var(--success)',
          color: 'white',
        }}>
          ✓ Added to cart!
        </div>
      )}
    </>
  );
}
