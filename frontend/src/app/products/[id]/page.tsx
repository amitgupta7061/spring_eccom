'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Product, ApiResponse } from '@/types';
import { api } from '@/lib/api';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = Number(params.id);
  
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.getProduct(productId) as ApiResponse<Product>;
        setProduct(response.data);
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }

    if (!product) return;

    setIsAdding(true);
    try {
      await addToCart(product.id, quantity);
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

  if (isLoading) {
    return (
      <div className="container" style={{ padding: '2rem 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          <div className="skeleton" style={{ aspectRatio: '1', borderRadius: 'var(--radius)' }} />
          <div>
            <div className="skeleton" style={{ height: '2rem', width: '60%', marginBottom: '1rem' }} />
            <div className="skeleton" style={{ height: '1.5rem', width: '40%', marginBottom: '2rem' }} />
            <div className="skeleton" style={{ height: '4rem', width: '100%', marginBottom: '1rem' }} />
            <div className="skeleton" style={{ height: '3rem', width: '50%' }} />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">😕</div>
          <h3 className="empty-state-title">Product not found</h3>
          <p className="empty-state-description">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      {/* Breadcrumb */}
      <nav style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '2rem',
        fontSize: '0.875rem',
        color: 'var(--muted-foreground)',
      }}>
        <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</Link>
        <span>/</span>
        <Link href="/products" style={{ textDecoration: 'none', color: 'inherit' }}>Products</Link>
        <span>/</span>
        <Link 
          href={`/products?category=${product.category}`} 
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          {product.category.replace('_', ' ')}
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--foreground)' }}>{product.name}</span>
      </nav>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '3rem',
      }} className="product-grid">
        {/* Product Image */}
        <div style={{
          position: 'relative',
          aspectRatio: '1',
          backgroundColor: 'var(--secondary)',
          borderRadius: 'var(--radius)',
          overflow: 'hidden',
        }}>
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          ) : (
            <div style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '8rem',
              color: 'var(--muted-foreground)',
            }}>
              📦
            </div>
          )}

          {product.stock <= 5 && product.stock > 0 && (
            <span style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              padding: '0.5rem 1rem',
              backgroundColor: 'var(--warning)',
              color: 'white',
              borderRadius: 'var(--radius)',
              fontWeight: 600,
            }}>
              Only {product.stock} left!
            </span>
          )}
        </div>

        {/* Product Info */}
        <div>
          {/* Category Badge */}
          <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>
            {product.category.replace('_', ' ')}
          </span>

          {/* Brand */}
          {product.brand && (
            <p style={{
              fontSize: '0.875rem',
              color: 'var(--muted-foreground)',
              fontWeight: 500,
              marginBottom: '0.5rem',
            }}>
              {product.brand}
            </p>
          )}

          {/* Name */}
          <h1 style={{
            fontSize: '2rem',
            fontWeight: 700,
            marginBottom: '1rem',
            lineHeight: 1.2,
          }}>
            {product.name}
          </h1>

          {/* Price */}
          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{
              fontSize: '2.5rem',
              fontWeight: 800,
              color: 'var(--primary)',
            }}>
              {formatPrice(product.price)}
            </span>
          </div>

          {/* Description */}
          <p style={{
            fontSize: '1rem',
            color: 'var(--muted-foreground)',
            lineHeight: 1.8,
            marginBottom: '2rem',
          }}>
            {product.description}
          </p>

          {/* Product Details */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem',
            padding: '1.5rem',
            backgroundColor: 'var(--secondary)',
            borderRadius: 'var(--radius)',
          }}>
            {product.color && (
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Color</span>
                <p style={{ fontWeight: 600 }}>{product.color}</p>
              </div>
            )}
            {product.size && (
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Size</span>
                <p style={{ fontWeight: 600 }}>{product.size}</p>
              </div>
            )}
            {product.material && (
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Material</span>
                <p style={{ fontWeight: 600 }}>{product.material}</p>
              </div>
            )}
            {product.weight && (
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Weight</span>
                <p style={{ fontWeight: 600 }}>{product.weight}</p>
              </div>
            )}
            {product.warranty && (
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Warranty</span>
                <p style={{ fontWeight: 600 }}>{product.warranty}</p>
              </div>
            )}
          </div>

          {/* Quantity & Add to Cart */}
          {product.stock > 0 ? (
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                border: '2px solid var(--border)',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
              }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{
                    width: '48px',
                    height: '48px',
                    border: 'none',
                    backgroundColor: 'var(--secondary)',
                    cursor: 'pointer',
                    fontSize: '1.25rem',
                  }}
                >
                  −
                </button>
                <span style={{
                  width: '64px',
                  textAlign: 'center',
                  fontWeight: 600,
                  fontSize: '1.125rem',
                }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  style={{
                    width: '48px',
                    height: '48px',
                    border: 'none',
                    backgroundColor: 'var(--secondary)',
                    cursor: 'pointer',
                    fontSize: '1.25rem',
                  }}
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={isAdding}
                className="btn btn-primary btn-lg"
                style={{ flex: 1 }}
              >
                {isAdding ? 'Adding...' : '🛒 Add to Cart'}
              </button>
            </div>
          ) : (
            <button
              disabled
              className="btn btn-lg"
              style={{
                width: '100%',
                backgroundColor: 'var(--muted)',
                color: 'var(--muted-foreground)',
                cursor: 'not-allowed',
              }}
            >
              Out of Stock
            </button>
          )}

          {/* Stock Info */}
          <p style={{
            marginTop: '1rem',
            fontSize: '0.875rem',
            color: product.stock > 5 ? 'var(--success)' : 'var(--warning)',
          }}>
            {product.stock > 0 
              ? `✓ ${product.stock} items in stock`
              : '✕ Currently unavailable'}
          </p>
        </div>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="toast" style={{
          backgroundColor: 'var(--success)',
          color: 'white',
        }}>
          ✓ Added to cart!
        </div>
      )}

      <style jsx>{`
        @media (min-width: 768px) {
          .product-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
