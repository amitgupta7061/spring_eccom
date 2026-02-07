import Link from 'next/link';

const categories = [
  'Clothing',
  'Electronics', 
  'Home Decor',
  'Books',
  'Sports',
  'Beauty',
  'Jewelry',
  'Footwear',
];

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'FAQs', href: '/faqs' },
  { name: 'Shipping Policy', href: '/shipping' },
  { name: 'Returns', href: '/returns' },
  { name: 'Privacy Policy', href: '/privacy' },
];

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--foreground)',
      color: 'white',
      marginTop: '4rem',
    }}>
      {/* Newsletter Section */}
      <div style={{
        background: 'var(--gradient-primary)',
        padding: '3rem 0',
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '1.5rem',
          }}>
            <h3 style={{
              fontSize: '1.75rem',
              fontWeight: 700,
            }}>
              Subscribe to Our Newsletter
            </h3>
            <p style={{
              fontSize: '1rem',
              opacity: 0.9,
              maxWidth: '500px',
            }}>
              Get the latest updates on new products and upcoming sales
            </p>
            <form style={{
              display: 'flex',
              gap: '0.75rem',
              width: '100%',
              maxWidth: '500px',
            }}>
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  flex: 1,
                  padding: '1rem 1.25rem',
                  borderRadius: 'var(--radius)',
                  border: 'none',
                  fontSize: '1rem',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '1rem 2rem',
                  borderRadius: 'var(--radius)',
                  border: 'none',
                  backgroundColor: 'var(--foreground)',
                  color: 'white',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container" style={{ padding: '4rem 1rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
        }}>
          {/* Brand */}
          <div>
            <h2 style={{
              fontSize: '1.75rem',
              fontWeight: 800,
              marginBottom: '1rem',
              background: 'var(--gradient-primary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              ShopVibe
            </h2>
            <p style={{
              fontSize: '0.875rem',
              opacity: 0.7,
              lineHeight: 1.8,
              marginBottom: '1.5rem',
            }}>
              Your one-stop destination for all your shopping needs. 
              Quality products at the best prices.
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem',
            }}>
              {['📘', '📸', '🐦', '📺'].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    fontSize: '1.25rem',
                    transition: 'all 0.2s',
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '1.25rem',
              color: 'white',
            }}>
              Categories
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {categories.map((category) => (
                <li key={category} style={{ marginBottom: '0.75rem' }}>
                  <Link
                    href={`/products?category=${category.toUpperCase().replace(' ', '_')}`}
                    style={{
                      color: 'rgba(255,255,255,0.7)',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      transition: 'color 0.2s',
                    }}
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '1.25rem',
              color: 'white',
            }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {quickLinks.map((link) => (
                <li key={link.name} style={{ marginBottom: '0.75rem' }}>
                  <Link
                    href={link.href}
                    style={{
                      color: 'rgba(255,255,255,0.7)',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      transition: 'color 0.2s',
                    }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '1.25rem',
              color: 'white',
            }}>
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                fontSize: '0.875rem',
                color: 'rgba(255,255,255,0.7)',
              }}>
                <span>📍</span>
                <span>123 Shopping Street, Mumbai, Maharashtra 400001, India</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.875rem',
                color: 'rgba(255,255,255,0.7)',
              }}>
                <span>📞</span>
                <span>1800-123-4567</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.875rem',
                color: 'rgba(255,255,255,0.7)',
              }}>
                <span>✉️</span>
                <span>support@shopvibe.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.1)',
        padding: '1.5rem 0',
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
            textAlign: 'center',
          }}>
            <p style={{
              fontSize: '0.875rem',
              color: 'rgba(255,255,255,0.5)',
            }}>
              © 2026 ShopVibe. All rights reserved.
            </p>
            <div style={{
              display: 'flex',
              gap: '1.5rem',
              fontSize: '1.5rem',
            }}>
              💳 💳 💳 💳 💳
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
