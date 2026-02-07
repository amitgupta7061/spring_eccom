'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Product, ApiResponse, ProductCategory } from '@/types';
import { api } from '@/lib/api';
import ProductCard from '@/components/ProductCard';

const heroSlides = [
  {
    title: 'Summer Collection 2026',
    subtitle: 'Discover the latest trends in fashion',
    cta: 'Shop Now',
    image: '👗',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  {
    title: 'Electronics Sale',
    subtitle: 'Up to 40% off on gadgets',
    cta: 'Explore Deals',
    image: '📱',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  },
  {
    title: 'Home Makeover',
    subtitle: 'Transform your space with style',
    cta: 'Shop Decor',
    image: '🏠',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  },
];

const categories: { name: string; icon: string; value: ProductCategory }[] = [
  { name: 'Clothing', icon: '👕', value: 'CLOTHING' },
  { name: 'Electronics', icon: '📱', value: 'ELECTRONICS' },
  { name: 'Home Decor', icon: '🏠', value: 'HOME_DECOR' },
  { name: 'Books', icon: '📚', value: 'BOOKS' },
  { name: 'Sports', icon: '⚽', value: 'SPORTS' },
  { name: 'Beauty', icon: '💄', value: 'BEAUTY' },
  { name: 'Jewelry', icon: '💎', value: 'JEWELRY' },
  { name: 'Footwear', icon: '👟', value: 'FOOTWEAR' },
];

const features = [
  { icon: '🚚', title: 'Free Shipping', description: 'On orders over ₹999' },
  { icon: '🔄', title: 'Easy Returns', description: '30-day return policy' },
  { icon: '🔒', title: 'Secure Payment', description: '100% secure checkout' },
  { icon: '📞', title: '24/7 Support', description: 'We\'re here to help' },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.getProducts() as ApiResponse<Product[]>;
        setFeaturedProducts(response.data.slice(0, 8));
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        minHeight: '500px',
        background: heroSlides[currentSlide].gradient,
        transition: 'background 0.5s ease',
        overflow: 'hidden',
      }}>
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '500px',
          padding: '2rem 1rem',
        }}>
          <div style={{
            maxWidth: '600px',
            color: 'white',
            animation: 'fadeIn 0.5s ease',
          }}>
            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 800,
              marginBottom: '1rem',
              lineHeight: 1.1,
            }}>
              {heroSlides[currentSlide].title}
            </h1>
            <p style={{
              fontSize: '1.25rem',
              opacity: 0.9,
              marginBottom: '2rem',
            }}>
              {heroSlides[currentSlide].subtitle}
            </p>
            <Link href="/products" className="btn" style={{
              backgroundColor: 'white',
              color: '#6366f1',
              padding: '1rem 2.5rem',
              fontSize: '1rem',
            }}>
              {heroSlides[currentSlide].cta} →
            </Link>
          </div>
          <div style={{
            fontSize: '12rem',
            opacity: 0.3,
            display: 'none',
          }} className="hero-icon">
            {heroSlides[currentSlide].image}
          </div>
        </div>

        {/* Slide Indicators */}
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '0.5rem',
        }}>
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              style={{
                width: currentSlide === index ? '2rem' : '0.75rem',
                height: '0.75rem',
                borderRadius: '9999px',
                backgroundColor: currentSlide === index ? 'white' : 'rgba(255,255,255,0.5)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </section>

      {/* Features Bar */}
      <section style={{
        backgroundColor: 'var(--card)',
        borderBottom: '1px solid var(--border)',
        padding: '1.5rem 0',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
          }}>
            {features.map((feature, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
              }}>
                <span style={{ fontSize: '2rem' }}>{feature.icon}</span>
                <div>
                  <h4 style={{ fontWeight: 600, fontSize: '0.9375rem' }}>
                    {feature.title}
                  </h4>
                  <p style={{ 
                    fontSize: '0.8125rem', 
                    color: 'var(--muted-foreground)' 
                  }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">
              Explore our wide range of product categories
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1rem',
          }}>
            {categories.map((category) => (
              <Link
                key={category.value}
                href={`/products?category=${category.value}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1.5rem',
                  backgroundColor: 'var(--card)',
                  borderRadius: 'var(--radius)',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  border: '2px solid transparent',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span style={{ fontSize: '2.5rem' }}>{category.icon}</span>
                <span style={{
                  fontWeight: 600,
                  color: 'var(--foreground)',
                  fontSize: '0.875rem',
                }}>
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ 
        padding: '4rem 0', 
        backgroundColor: 'var(--secondary)' 
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
          }}>
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle" style={{ marginBottom: 0 }}>
                Handpicked just for you
              </p>
            </div>
            <Link href="/products" className="btn btn-outline">
              View All →
            </Link>
          </div>

          {isLoading ? (
            <div className="grid-products">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="skeleton" style={{ 
                  height: '350px',
                  borderRadius: 'var(--radius)',
                }} />
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid-products">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">📦</div>
              <h3 className="empty-state-title">No products yet</h3>
              <p className="empty-state-description">
                Check back soon for amazing products!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Banner Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)',
              borderRadius: 'var(--radius)',
              padding: '2.5rem',
              color: 'white',
            }}>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Flash Sale! 🔥
              </h3>
              <p style={{ opacity: 0.9, marginBottom: '1.5rem' }}>
                Up to 50% off on selected items. Limited time only!
              </p>
              <Link href="/products" className="btn" style={{
                backgroundColor: 'white',
                color: '#ff6b6b',
              }}>
                Shop Sale
              </Link>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
              borderRadius: 'var(--radius)',
              padding: '2.5rem',
              color: 'var(--foreground)',
            }}>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                New Arrivals ✨
              </h3>
              <p style={{ opacity: 0.8, marginBottom: '1.5rem' }}>
                Fresh styles just dropped. Be the first to shop!
              </p>
              <Link href="/products" className="btn btn-primary">
                Explore New In
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @media (min-width: 768px) {
          .hero-icon {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
}
