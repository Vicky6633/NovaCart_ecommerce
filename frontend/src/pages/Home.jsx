import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data.slice(0, 4));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home-container">
      <section className="hero-banner">
        <div className="hero-content">
          <p className="hero-badge">Fresh picks • Fast delivery</p>
          <h1>Discover products you’ll love</h1>
          <p className="hero-text">
            Shop thoughtfully curated essentials, everyday favorites, and trending deals in one smooth experience.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn">Shop Now</Link>
            <Link to="/about" className="btn btn-secondary">Learn More</Link>
          </div>
        </div>

        <div className="hero-highlights">
          <div className="hero-card">
            <strong>4.9/5</strong>
            <span>Customer satisfaction</span>
          </div>
          <div className="hero-card">
            <strong>24/7</strong>
            <span>Support available</span>
          </div>
          <div className="hero-card">
            <strong>Free</strong>
            <span>Shipping on select items</span>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <div>
            <p className="section-kicker">Featured</p>
            <h2>Popular right now</h2>
          </div>
          <Link to="/shop" className="text-link">View all</Link>
        </div>

        {loading ? (
          <div className="loading-state">Loading featured products...</div>
        ) : products.length === 0 ? (
          <div className="loading-state">No featured products available right now.</div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
