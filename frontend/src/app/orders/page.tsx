'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { api } from '@/lib/api';
import { Order, ApiResponse } from '@/types';

const statusColors: Record<string, { bg: string; color: string }> = {
  PENDING: { bg: '#fef3c7', color: '#92400e' },
  CONFIRMED: { bg: '#dbeafe', color: '#1e40af' },
  PROCESSING: { bg: '#e0e7ff', color: '#4338ca' },
  SHIPPED: { bg: '#cffafe', color: '#0e7490' },
  DELIVERED: { bg: '#d1fae5', color: '#065f46' },
  CANCELLED: { bg: '#fee2e2', color: '#991b1b' },
};

export default function OrdersPage() {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.getOrders() as ApiResponse<Order[]>;
        setOrders(response.data);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchOrders();
    }
  }, [isAuthenticated]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">🔒</div>
          <h3 className="empty-state-title">Please login to view your orders</h3>
          <p className="empty-state-description">
            Sign in to view your order history.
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
        <h1 className="section-title">My Orders</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton" style={{ height: '150px', borderRadius: 'var(--radius)' }} />
          ))}
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">📦</div>
          <h3 className="empty-state-title">No orders yet</h3>
          <p className="empty-state-description">
            You haven't placed any orders yet. Start shopping now!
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
      <h1 className="section-title">My Orders</h1>
      <p className="section-subtitle">{orders.length} orders placed</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              backgroundColor: 'var(--card)',
              borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow)',
              overflow: 'hidden',
            }}
          >
            {/* Order Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem 1.5rem',
              backgroundColor: 'var(--secondary)',
              borderBottom: '1px solid var(--border)',
              flexWrap: 'wrap',
              gap: '1rem',
            }}>
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                    ORDER ID
                  </span>
                  <p style={{ fontWeight: 600 }}>#{order.id}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                    PLACED ON
                  </span>
                  <p style={{ fontWeight: 500 }}>{formatDate(order.createdAt)}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                    TOTAL
                  </span>
                  <p style={{ fontWeight: 700, color: 'var(--primary)' }}>
                    {formatPrice(order.totalAmount)}
                  </p>
                </div>
              </div>
              <span style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 600,
                backgroundColor: statusColors[order.status]?.bg || '#f1f5f9',
                color: statusColors[order.status]?.color || '#475569',
              }}>
                {order.status}
              </span>
            </div>

            {/* Order Items */}
            <div style={{ padding: '1.5rem' }}>
              <div style={{
                display: 'flex',
                gap: '1rem',
                overflowX: 'auto',
                paddingBottom: '0.5rem',
              }}>
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      minWidth: '250px',
                      padding: '1rem',
                      backgroundColor: 'var(--secondary)',
                      borderRadius: 'var(--radius)',
                    }}
                  >
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--muted)',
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
                        }}>
                          📦
                        </div>
                      )}
                    </div>
                    <div>
                      <p style={{
                        fontWeight: 500,
                        fontSize: '0.875rem',
                        marginBottom: '0.25rem',
                      }}>
                        {item.productName}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                        Qty: {item.quantity} × {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Shipping Address */}
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                backgroundColor: 'var(--secondary)',
                borderRadius: 'var(--radius)',
              }}>
                <p style={{
                  fontSize: '0.75rem',
                  color: 'var(--muted-foreground)',
                  marginBottom: '0.5rem',
                }}>
                  📍 SHIPPING ADDRESS
                </p>
                <p style={{ fontWeight: 500 }}>{order.shippingName}</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                  {order.shippingAddress}, {order.shippingCity}, {order.shippingState} - {order.shippingPincode}
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                  📞 {order.shippingPhone}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
