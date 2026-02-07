'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import { api } from '@/lib/api';
import { ApiResponse, Order } from '@/types';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    shippingName: user?.name || '',
    shippingPhone: user?.phone || '',
    shippingAddress: user?.address || '',
    shippingCity: user?.city || '',
    shippingState: user?.state || '',
    shippingPincode: user?.pincode || '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.shippingName.trim()) {
      newErrors.shippingName = 'Name is required';
    }
    if (!formData.shippingPhone.trim()) {
      newErrors.shippingPhone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.shippingPhone)) {
      newErrors.shippingPhone = 'Enter a valid 10-digit phone number';
    }
    if (!formData.shippingAddress.trim()) {
      newErrors.shippingAddress = 'Address is required';
    }
    if (!formData.shippingCity.trim()) {
      newErrors.shippingCity = 'City is required';
    }
    if (!formData.shippingState.trim()) {
      newErrors.shippingState = 'State is required';
    }
    if (!formData.shippingPincode.trim()) {
      newErrors.shippingPincode = 'Pincode is required';
    } else if (!/^[0-9]{6}$/.test(formData.shippingPincode)) {
      newErrors.shippingPincode = 'Enter a valid 6-digit pincode';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await api.placeOrder(formData) as ApiResponse<Order>;
      await clearCart();
      router.push(`/orders/${response.data.id}?success=true`);
    } catch (error) {
      console.error('Failed to place order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">🔒</div>
          <h3 className="empty-state-title">Please login to checkout</h3>
          <p className="empty-state-description">
            Sign in to complete your purchase.
          </p>
          <Link href="/auth/login" className="btn btn-primary">
            Login Now
          </Link>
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
            Add items to your cart before checkout.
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
      <h1 className="section-title">Checkout</h1>
      <p className="section-subtitle">Complete your order</p>

      <form onSubmit={handleSubmit}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '2rem',
        }} className="checkout-layout">
          {/* Shipping Form */}
          <div>
            <div style={{
              backgroundColor: 'var(--card)',
              borderRadius: 'var(--radius)',
              padding: '2rem',
              boxShadow: 'var(--shadow)',
            }}>
              <h2 style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                📦 Shipping Details
              </h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1rem',
              }}>
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    name="shippingName"
                    className="input"
                    value={formData.shippingName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                  />
                  {errors.shippingName && (
                    <span className="form-error">{errors.shippingName}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    name="shippingPhone"
                    className="input"
                    value={formData.shippingPhone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                  />
                  {errors.shippingPhone && (
                    <span className="form-error">{errors.shippingPhone}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Address *</label>
                <textarea
                  name="shippingAddress"
                  className="input"
                  value={formData.shippingAddress}
                  onChange={handleChange}
                  placeholder="House/Flat No., Street, Locality"
                  rows={3}
                  style={{ resize: 'none' }}
                />
                {errors.shippingAddress && (
                  <span className="form-error">{errors.shippingAddress}</span>
                )}
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '1rem',
              }}>
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    name="shippingCity"
                    className="input"
                    value={formData.shippingCity}
                    onChange={handleChange}
                    placeholder="City"
                  />
                  {errors.shippingCity && (
                    <span className="form-error">{errors.shippingCity}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">State *</label>
                  <input
                    type="text"
                    name="shippingState"
                    className="input"
                    value={formData.shippingState}
                    onChange={handleChange}
                    placeholder="State"
                  />
                  {errors.shippingState && (
                    <span className="form-error">{errors.shippingState}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Pincode *</label>
                  <input
                    type="text"
                    name="shippingPincode"
                    className="input"
                    value={formData.shippingPincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                  />
                  {errors.shippingPincode && (
                    <span className="form-error">{errors.shippingPincode}</span>
                  )}
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Order Notes (Optional)</label>
                <textarea
                  name="notes"
                  className="input"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any special instructions for delivery..."
                  rows={2}
                  style={{ resize: 'none' }}
                />
              </div>
            </div>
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

              {/* Cart Items */}
              <div style={{
                maxHeight: '300px',
                overflowY: 'auto',
                marginBottom: '1.5rem',
              }}>
                {cart.items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      marginBottom: '1rem',
                      paddingBottom: '1rem',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <div style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--secondary)',
                      overflow: 'hidden',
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
                        }}>
                          📦
                        </div>
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        marginBottom: '0.25rem',
                      }}>
                        {item.productName}
                      </p>
                      <p style={{
                        fontSize: '0.75rem',
                        color: 'var(--muted-foreground)',
                      }}>
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p style={{ fontWeight: 600 }}>
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.75rem',
                color: 'var(--muted-foreground)',
              }}>
                <span>Subtotal</span>
                <span>{formatPrice(cart.totalAmount)}</span>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.75rem',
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
                fontSize: '1.25rem',
                fontWeight: 700,
              }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>
                  {formatPrice(cart.totalAmount + (cart.totalAmount >= 999 ? 0 : 99))}
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', marginTop: '1.5rem' }}
              >
                {isSubmitting ? 'Placing Order...' : '✓ Place Order'}
              </button>

              <Link
                href="/cart"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  marginTop: '1rem',
                  color: 'var(--muted-foreground)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                }}
              >
                ← Back to Cart
              </Link>
            </div>
          </div>
        </div>
      </form>

      <style jsx>{`
        @media (min-width: 1024px) {
          .checkout-layout {
            grid-template-columns: 1fr 400px !important;
          }
        }
      `}</style>
    </div>
  );
}
