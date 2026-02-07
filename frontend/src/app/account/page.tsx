'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { api } from '@/lib/api';
import { User, ApiResponse } from '@/types';

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        state: user.state || '',
        pincode: user.pincode || '',
      });
    }
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      await api.updateProfile(formData);
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">🔒</div>
          <h3 className="empty-state-title">Please login to view your account</h3>
          <p className="empty-state-description">
            Sign in to manage your profile and orders.
          </p>
          <Link href="/auth/login" className="btn btn-primary">
            Login Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <h1 className="section-title">My Account</h1>
      <p className="section-subtitle">Manage your profile and preferences</p>

      {success && (
        <div style={{
          padding: '1rem',
          backgroundColor: '#d1fae5',
          color: '#065f46',
          borderRadius: 'var(--radius)',
          marginBottom: '1.5rem',
          textAlign: 'center',
        }}>
          ✓ {success}
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
      }}>
        {/* Profile Card */}
        <div style={{
          backgroundColor: 'var(--card)',
          borderRadius: 'var(--radius)',
          padding: '2rem',
          boxShadow: 'var(--shadow)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            marginBottom: '2rem',
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'var(--gradient-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2rem',
              fontWeight: 700,
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{user?.name}</h2>
              <p style={{ color: 'var(--muted-foreground)' }}>{user?.email}</p>
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="input"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="input"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="10-digit phone number"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Address</label>
                <textarea
                  className="input"
                  value={formData.address}
                  onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="Your address"
                  rows={2}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    className="input"
                    value={formData.city}
                    onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">State</label>
                  <input
                    type="text"
                    className="input"
                    value={formData.state}
                    onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Pincode</label>
                <input
                  type="text"
                  className="input"
                  value={formData.pincode}
                  onChange={(e) => setFormData(prev => ({ ...prev, pincode: e.target.value }))}
                  placeholder="6-digit pincode"
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Phone</span>
                  <p style={{ fontWeight: 500 }}>{formData.phone || 'Not set'}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Address</span>
                  <p style={{ fontWeight: 500 }}>{formData.address || 'Not set'}</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>City</span>
                    <p style={{ fontWeight: 500 }}>{formData.city || '-'}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>State</span>
                    <p style={{ fontWeight: 500 }}>{formData.state || '-'}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Pincode</span>
                    <p style={{ fontWeight: 500 }}>{formData.pincode || '-'}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-outline"
                style={{ width: '100%', marginTop: '1.5rem' }}
              >
                ✏️ Edit Profile
              </button>
            </>
          )}
        </div>

        {/* Quick Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link href="/orders" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1.5rem',
            backgroundColor: 'var(--card)',
            borderRadius: 'var(--radius)',
            textDecoration: 'none',
            color: 'var(--foreground)',
            boxShadow: 'var(--shadow)',
            transition: 'all 0.2s',
          }}>
            <span style={{ fontSize: '2rem' }}>📦</span>
            <div>
              <h3 style={{ fontWeight: 600 }}>My Orders</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                View your order history
              </p>
            </div>
            <span style={{ marginLeft: 'auto', fontSize: '1.5rem' }}>→</span>
          </Link>

          <Link href="/cart" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1.5rem',
            backgroundColor: 'var(--card)',
            borderRadius: 'var(--radius)',
            textDecoration: 'none',
            color: 'var(--foreground)',
            boxShadow: 'var(--shadow)',
            transition: 'all 0.2s',
          }}>
            <span style={{ fontSize: '2rem' }}>🛒</span>
            <div>
              <h3 style={{ fontWeight: 600 }}>Shopping Cart</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                View items in your cart
              </p>
            </div>
            <span style={{ marginLeft: 'auto', fontSize: '1.5rem' }}>→</span>
          </Link>

          <Link href="/products" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1.5rem',
            backgroundColor: 'var(--card)',
            borderRadius: 'var(--radius)',
            textDecoration: 'none',
            color: 'var(--foreground)',
            boxShadow: 'var(--shadow)',
            transition: 'all 0.2s',
          }}>
            <span style={{ fontSize: '2rem' }}>🛍️</span>
            <div>
              <h3 style={{ fontWeight: 600 }}>Browse Products</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                Continue shopping
              </p>
            </div>
            <span style={{ marginLeft: 'auto', fontSize: '1.5rem' }}>→</span>
          </Link>

          <button
            onClick={logout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1.5rem',
              backgroundColor: '#fee2e2',
              borderRadius: 'var(--radius)',
              border: 'none',
              cursor: 'pointer',
              color: '#991b1b',
              textAlign: 'left',
            }}
          >
            <span style={{ fontSize: '2rem' }}>🚪</span>
            <div>
              <h3 style={{ fontWeight: 600 }}>Logout</h3>
              <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>
                Sign out of your account
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
