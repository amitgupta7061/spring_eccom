'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';

export default function CartPage() {
  const router = useRouter();
  const { cart, isLoading, updateQuantity, removeItem, clearCart } = useCart();
  const { isAuthenticated } = useAuth();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (!isAuthenticated) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">🔒</div>
          <h3 className="empty-state-title">Please login to view your cart</h3>
          <p className="empty-state-description">
            Sign in to access your shopping cart and continue shopping.
          </p>
          <Link href="/auth/login" className="btn btn-primary">
            Login Now
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container" style={{ padding: '2rem 1rem' }}>
        <h1 className="section-title">Shopping Cart</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton" style={{ height: '120px', borderRadius: 'var(--radius)' }} />
          ))}
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h3 className="empty-state-title">Your cart is empty</h3>
          <p className="empty-state-description">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link href="/products" className="btn btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <h1 className="section-title">Shopping Cart</h1>
      <p className="section-subtitle">{cart.totalItems} items in your cart</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '2rem',
      }} className="cart-layout">
        {/* Cart Items */}
        <div>
          {cart.items.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                gap: '1.5rem',
                padding: '1.5rem',
                backgroundColor: 'var(--card)',
                borderRadius: 'var(--radius)',
                marginBottom: '1rem',
                boxShadow: 'var(--shadow)',
              }}
            >
              {/* Image */}
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: 'var(--radius)',
                backgroundColor: 'var(--secondary)',
                overflow: 'hidden',
                flexShrink: 0,
              }}>
                {item.productImage ? (
                  <img
                    src={item.productImage}
                    alt={item.productName}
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
                    fontSize: '2rem',
                  }}>
                    📦
                  </div>
                )}
              </div>

              {/* Details */}
              <div style={{ flex: 1 }}>
                <Link
                  href={`/products/${item.productId}`}
                  style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: 'var(--foreground)',
                    textDecoration: 'none',
                  }}
                >
                  {item.productName}
                </Link>
                <p style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: 'var(--primary)',
                  marginTop: '0.5rem',
                }}>
                  {formatPrice(item.price)}
                </p>

                {/* Quantity Controls */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginTop: '1rem',
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)',
                    overflow: 'hidden',
                  }}>
                    <button
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      style={{
                        width: '36px',
                        height: '36px',
                        border: 'none',
                        backgroundColor: 'var(--secondary)',
                        cursor: 'pointer',
                      }}
                    >
                      −
                    </button>
                    <span style={{
                      width: '40px',
                      textAlign: 'center',
                      fontWeight: 600,
                    }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      style={{
                        width: '36px',
                        height: '36px',
                        border: 'none',
                        backgroundColor: 'var(--secondary)',
                        cursor: 'pointer',
                      }}
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--error)',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                    }}
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>

              {/* Item Total */}
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                  Subtotal
                </p>
                <p style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--foreground)',
                }}>
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            </div>
          ))}

          {/* Clear Cart */}
          <button
            onClick={clearCart}
            className="btn btn-ghost"
            style={{ marginTop: '1rem' }}
          >
            🗑️ Clear Cart
          </button>
        </div>

        {/* Order Summary */}
        <div style={{
          position: 'sticky',
          top: '100px',
          height: 'fit-content',
        }}>
          <div style={{
            backgroundColor: 'var(--card)',
            borderRadius: 'var(--radius)',
            padding: '1.5rem',
            boxShadow: 'var(--shadow)',
          }}>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
            }}>
              Order Summary
            </h2>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              color: 'var(--muted-foreground)',
            }}>
              <span>Subtotal ({cart.totalItems} items)</span>
              <span>{formatPrice(cart.totalAmount)}</span>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              color: 'var(--muted-foreground)',
            }}>
              <span>Shipping</span>
              <span style={{ color: 'var(--success)' }}>
                {cart.totalAmount >= 999 ? 'FREE' : formatPrice(99)}
              </span>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border)',
              fontSize: '1.125rem',
              fontWeight: 700,
            }}>
              <span>Total</span>
              <span style={{ color: 'var(--primary)' }}>
                {formatPrice(cart.totalAmount + (cart.totalAmount >= 999 ? 0 : 99))}
              </span>
            </div>

            {cart.totalAmount < 999 && (
              <p style={{
                marginTop: '1rem',
                fontSize: '0.75rem',
                color: 'var(--muted-foreground)',
                textAlign: 'center',
              }}>
                Add {formatPrice(999 - cart.totalAmount)} more for free shipping!
              </p>
            )}

            <button
              onClick={() => router.push('/checkout')}
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '1.5rem' }}
            >
              Proceed to Checkout →
            </button>

            <Link
              href="/products"
              style={{
                display: 'block',
                textAlign: 'center',
                marginTop: '1rem',
                color: 'var(--muted-foreground)',
                textDecoration: 'none',
                fontSize: '0.875rem',
              }}
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (min-width: 1024px) {
          .cart-layout {
            grid-template-columns: 1fr 380px !important;
          }
        }
      `}</style>
    </div>
  );
}
