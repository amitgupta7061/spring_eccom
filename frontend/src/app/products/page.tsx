'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Product, ApiResponse, Page, ProductCategory } from '@/types';
import { api } from '@/lib/api';
import ProductCard from '@/components/ProductCard';

const categories: { name: string; value: ProductCategory | 'ALL' }[] = [
  { name: 'All Products', value: 'ALL' },
  { name: 'Clothing', value: 'CLOTHING' },
  { name: 'Electronics', value: 'ELECTRONICS' },
  { name: 'Home Decor', value: 'HOME_DECOR' },
  { name: 'Books', value: 'BOOKS' },
  { name: 'Sports', value: 'SPORTS' },
  { name: 'Beauty', value: 'BEAUTY' },
  { name: 'Jewelry', value: 'JEWELRY' },
  { name: 'Footwear', value: 'FOOTWEAR' },
  { name: 'Toys', value: 'TOYS' },
  { name: 'Grocery', value: 'GROCERY' },
];

const sortOptions = [
  { name: 'Newest First', value: 'createdAt' },
  { name: 'Price: Low to High', value: 'price' },
  { name: 'Name: A-Z', value: 'name' },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const searchQuery = searchParams.get('search');

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'ALL');
  const [sortBy, setSortBy] = useState('createdAt');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [searchInput, setSearchInput] = useState(searchQuery || '');

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
    if (searchQuery) {
      setSearchInput(searchQuery);
    }
  }, [categoryParam, searchQuery]);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        let response;
        
        if (searchInput) {
          response = await api.searchProducts(searchInput, currentPage, 12) as ApiResponse<Page<Product>>;
          setProducts(response.data.content);
          setTotalPages(response.data.totalPages);
        } else if (selectedCategory && selectedCategory !== 'ALL') {
          response = await api.getProductsByCategoryPaginated(
            selectedCategory,
            currentPage,
            12
          ) as ApiResponse<Page<Product>>;
          setProducts(response.data.content);
          setTotalPages(response.data.totalPages);
        } else {
          response = await api.getProductsPaginated(currentPage, 12, sortBy) as ApiResponse<Page<Product>>;
          setProducts(response.data.content);
          setTotalPages(response.data.totalPages);
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory, sortBy, currentPage, searchInput]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(0);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSearchInput('');
    setCurrentPage(0);
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="section-title">
          {searchInput 
            ? `Search results for "${searchInput}"` 
            : selectedCategory !== 'ALL' 
              ? selectedCategory.replace('_', ' ')
              : 'All Products'}
        </h1>
        <p className="section-subtitle" style={{ marginBottom: 0 }}>
          {products.length} products found
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '280px 1fr',
        gap: '2rem',
      }}>
        {/* Sidebar Filters */}
        <aside style={{
          display: 'none',
        }} className="sidebar">
          {/* Search */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '1rem',
            }}>
              Search
            </h3>
            <form onSubmit={handleSearch}>
              <input
                type="text"
                className="input"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </form>
          </div>

          {/* Categories */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '1rem',
            }}>
              Categories
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => handleCategoryChange(category.value)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius)',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    backgroundColor: selectedCategory === category.value 
                      ? 'var(--primary)' 
                      : 'transparent',
                    color: selectedCategory === category.value 
                      ? 'white' 
                      : 'var(--foreground)',
                    fontWeight: selectedCategory === category.value ? 600 : 400,
                    transition: 'all 0.2s',
                  }}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '1rem',
            }}>
              Sort By
            </h3>
            <select
              className="input"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.name}
                </option>
              ))}
            </select>
          </div>
        </aside>

        {/* Main Content */}
        <main>
          {/* Mobile Filters */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            marginBottom: '1.5rem',
            overflowX: 'auto',
            paddingBottom: '0.5rem',
          }}>
            <select
              className="input"
              style={{ width: 'auto', minWidth: '150px' }}
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.name}
                </option>
              ))}
            </select>
            <select
              className="input"
              style={{ width: 'auto', minWidth: '150px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.name}
                </option>
              ))}
            </select>
          </div>

          {/* Products Grid */}
          {isLoading ? (
            <div className="grid-products">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="skeleton" style={{ 
                  height: '350px',
                  borderRadius: 'var(--radius)',
                }} />
              ))}
            </div>
          ) : products.length > 0 ? (
            <>
              <div className="grid-products">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  marginTop: '3rem',
                }}>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                    disabled={currentPage === 0}
                    style={{ opacity: currentPage === 0 ? 0.5 : 1 }}
                  >
                    ← Previous
                  </button>
                  
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                  }}>
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i)}
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: 'var(--radius)',
                          border: 'none',
                          cursor: 'pointer',
                          backgroundColor: currentPage === i 
                            ? 'var(--primary)' 
                            : 'var(--secondary)',
                          color: currentPage === i ? 'white' : 'var(--foreground)',
                          fontWeight: 600,
                        }}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>

                  <button
                    className="btn btn-secondary"
                    onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                    disabled={currentPage === totalPages - 1}
                    style={{ opacity: currentPage === totalPages - 1 ? 0.5 : 1 }}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3 className="empty-state-title">No products found</h3>
              <p className="empty-state-description">
                Try adjusting your search or filter to find what you're looking for.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSearchInput('');
                }}
                className="btn btn-primary"
              >
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>

      <style jsx>{`
        @media (min-width: 1024px) {
          .sidebar {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
}

function ProductsLoading() {
  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <div className="skeleton" style={{ height: '2.5rem', width: '200px', marginBottom: '1rem' }} />
      <div className="skeleton" style={{ height: '1.5rem', width: '150px', marginBottom: '2rem' }} />
      <div className="grid-products">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="skeleton" style={{ 
            height: '350px',
            borderRadius: 'var(--radius)',
          }} />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsLoading />}>
      <ProductsContent />
    </Suspense>
  );
}
