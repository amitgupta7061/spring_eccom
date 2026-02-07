'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useCart } from '@/lib/cart-context';
import { ProductCategory } from '@/types';

const categories: { name: string; value: ProductCategory }[] = [
  { name: 'Clothing', value: 'CLOTHING' },
  { name: 'Electronics', value: 'ELECTRONICS' },
  { name: 'Home Decor', value: 'HOME_DECOR' },
  { name: 'Books', value: 'BOOKS' },
  { name: 'Sports', value: 'SPORTS' },
  { name: 'Beauty', value: 'BEAUTY' },
  { name: 'Jewelry', value: 'JEWELRY' },
  { name: 'Footwear', value: 'FOOTWEAR' },
];

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div className="container">
        {/* Top Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.75rem 0',
          fontSize: '0.75rem',
          color: 'var(--muted-foreground)',
          borderBottom: '1px solid var(--border)',
        }}>
          <span>Free shipping on orders over ₹999</span>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span>📞 1800-123-4567</span>
            <span>✉️ support@store.com</span>
          </div>
        </div>

        {/* Main Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem 0',
        }}>
          {/* Logo */}
          <Link href="/" style={{
            fontSize: '1.75rem',
            fontWeight: 800,
            textDecoration: 'none',
            background: 'var(--gradient-primary)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            ShopVibe
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} style={{
            display: 'none',
            flex: 1,
            maxWidth: '500px',
            margin: '0 2rem',
          }} className="search-desktop">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'var(--secondary)',
              borderRadius: 'var(--radius)',
              padding: '0.5rem 1rem',
            }}>
              <input
                type="text"
                placeholder="Search for products, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  fontSize: '0.875rem',
                }}
              />
              <button type="submit" style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.25rem',
              }}>
                🔍
              </button>
            </div>
          </form>

          {/* Right Actions */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
          }}>
            {/* Mobile Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="mobile-only"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.25rem',
                display: 'none',
              }}
            >
              🔍
            </button>

            {/* Cart */}
            <Link href="/cart" style={{
              position: 'relative',
              textDecoration: 'none',
              fontSize: '1.5rem',
            }}>
              🛒
              {itemCount > 0 && (
                <span className="cart-badge">{itemCount}</span>
              )}
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0.5rem',
                  }}
                >
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--gradient-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                  }}>
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                </button>

                {isProfileMenuOpen && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: '0.5rem',
                    backgroundColor: 'var(--card)',
                    borderRadius: 'var(--radius)',
                    boxShadow: 'var(--shadow-lg)',
                    minWidth: '200px',
                    padding: '0.5rem 0',
                    zIndex: 100,
                  }}>
                    <div style={{
                      padding: '0.75rem 1rem',
                      borderBottom: '1px solid var(--border)',
                    }}>
                      <p style={{ fontWeight: 600 }}>{user?.name}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                        {user?.email}
                      </p>
                    </div>
                    <Link href="/account" style={{
                      display: 'block',
                      padding: '0.75rem 1rem',
                      textDecoration: 'none',
                      color: 'var(--foreground)',
                    }}>
                      👤 My Account
                    </Link>
                    <Link href="/orders" style={{
                      display: 'block',
                      padding: '0.75rem 1rem',
                      textDecoration: 'none',
                      color: 'var(--foreground)',
                    }}>
                      📦 My Orders
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsProfileMenuOpen(false);
                      }}
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--error)',
                      }}
                    >
                      🚪 Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <Link href="/auth/login" className="btn btn-ghost btn-sm">
                  Login
                </Link>
                <Link href="/auth/signup" className="btn btn-primary btn-sm">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="mobile-only"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.5rem',
                display: 'none',
              }}
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Categories Navigation */}
        <nav style={{
          display: 'flex',
          gap: '0.5rem',
          padding: '0.75rem 0',
          overflowX: 'auto',
        }}>
          <Link href="/products" style={{
            padding: '0.5rem 1rem',
            borderRadius: 'var(--radius)',
            textDecoration: 'none',
            color: 'var(--foreground)',
            fontSize: '0.875rem',
            fontWeight: 500,
            whiteSpace: 'nowrap',
            transition: 'all 0.2s',
          }}>
            All Products
          </Link>
          {categories.map((category) => (
            <Link
              key={category.value}
              href={`/products?category=${category.value}`}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius)',
                textDecoration: 'none',
                color: 'var(--muted-foreground)',
                fontSize: '0.875rem',
                fontWeight: 500,
                whiteSpace: 'nowrap',
                transition: 'all 0.2s',
              }}
            >
              {category.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Search */}
      {isSearchOpen && (
        <div className="container" style={{ paddingBottom: '1rem' }}>
          <form onSubmit={handleSearch}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'var(--secondary)',
              borderRadius: 'var(--radius)',
              padding: '0.75rem 1rem',
            }}>
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  fontSize: '1rem',
                }}
                autoFocus
              />
              <button type="submit" style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.25rem',
              }}>
                🔍
              </button>
            </div>
          </form>
        </div>
      )}

      <style jsx>{`
        @media (min-width: 768px) {
          .search-desktop {
            display: flex !important;
          }
          .mobile-only {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .mobile-only {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
