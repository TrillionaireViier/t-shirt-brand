import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, ArrowRight } from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    name: 'Oversized Heavyweight Tee',
    category: 'Essentials',
    price: '$45',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1587&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Acid Wash Boxy Fit',
    category: 'Vintage Collection',
    price: '$55',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1664&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Minimalist Logo Print',
    category: 'Core',
    price: '$40',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1480&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Graphic Graphic Longsleeve',
    category: 'Artist Series',
    price: '$60',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1470&auto=format&fit=crop'
  }
];

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar" style={{ padding: scrolled ? '1rem 0' : '1.5rem 0' }}>
        <div className="container nav-content">
          <div className="nav-links" style={{ display: 'none', '@media(minWidth: 768px)': { display: 'flex' } } as any}>
            <a href="#" className="nav-link">Shop</a>
            <a href="#" className="nav-link">Collections</a>
            <a href="#" className="nav-link">About</a>
          </div>
          
          <a href="#" className="brand">ELEV<span>A</span>TE</a>
          
          <div className="nav-actions">
            <button className="icon-btn"><Search size={22} /></button>
            <button className="icon-btn">
              <ShoppingBag size={22} />
              <span className="cart-badge">2</span>
            </button>
            <button className="icon-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ display: 'none' }}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="hero">
        <div className="hero-bg"></div>
        <div className="container hero-content">
          <span className="hero-subtitle animate-fade-up">New Season / Collection 001</span>
          <h1 className="hero-title animate-fade-up delay-1">Define Your<br/>Silhouette.</h1>
          <div className="animate-fade-up delay-2">
            <button className="btn-primary">
              Explore Collection
            </button>
          </div>
        </div>
      </header>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="hero-subtitle" style={{ fontSize: '0.8rem', marginBottom: '0.5rem' }}>Curated Selection</span>
              <h2 className="section-title">New Arrivals</h2>
            </div>
            <a href="#" className="view-all">View All <ArrowRight size={16} style={{ verticalAlign: 'middle', marginLeft: '5px' }}/></a>
          </div>
          
          <div className="product-grid">
            {PRODUCTS.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} className="product-image" />
                  <button className="product-add">Quick Add</button>
                </div>
                <div className="product-info">
                  <div>
                    <h3 className="product-name">{product.name}</h3>
                    <span className="product-category">{product.category}</span>
                  </div>
                  <div className="product-price">{product.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story / Banner */}
      <section style={{ background: 'var(--bg-secondary)', padding: '6rem 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>Born in the streets.<br/>Crafted for the future.</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '3rem' }}>
            ELEVATE isn't just about clothing; it's an attitude. We meticulously source heavyweight, sustainable cotton and apply brutalist design principles to create everyday staples that stand the test of time.
          </p>
          <button className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--text-primary)', color: 'var(--text-primary)' }}>
            Our Story
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#" className="brand" style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'block' }}>ELEV<span>A</span>TE</a>
              <p className="footer-text">
                Premium heavyweight apparel.<br/>
                Redefining modern streetwear basics.
              </p>
              <div className="social-links">
                <a href="#" className="social-link" style={{fontSize: '0.8rem'}}>IG</a>
                <a href="#" className="social-link" style={{fontSize: '0.8rem'}}>TW</a>
                <a href="#" className="social-link" style={{fontSize: '0.8rem'}}>FB</a>
              </div>
            </div>
            
            <div>
              <h4 className="footer-heading">Shop</h4>
              <div className="footer-links">
                <a href="#" className="footer-link">All Products</a>
                <a href="#" className="footer-link">T-Shirts</a>
                <a href="#" className="footer-link">Hoodies</a>
                <a href="#" className="footer-link">Accessories</a>
              </div>
            </div>

            <div>
              <h4 className="footer-heading">Support</h4>
              <div className="footer-links">
                <a href="#" className="footer-link">FAQ</a>
                <a href="#" className="footer-link">Shipping</a>
                <a href="#" className="footer-link">Returns</a>
                <a href="#" className="footer-link">Contact Us</a>
              </div>
            </div>

            <div>
              <h4 className="footer-heading">Newsletter</h4>
              <p className="footer-text" style={{ fontSize: '0.9rem' }}>Subscribe to get 10% off your first order and early access to drops.</p>
              <div style={{ display: 'flex', marginTop: '1rem' }}>
                <input 
                  type="email" 
                  placeholder="Your email" 
                  style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border)', color: 'white', padding: '0.5rem 0', width: '100%', outline: 'none' }}
                />
                <button style={{ color: 'var(--accent)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.8rem', paddingLeft: '1rem' }}>Join</button>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} ELEVATE APPAREL. All rights reserved.</span>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a href="#" className="footer-link">Privacy Policy</a>
              <a href="#" className="footer-link">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
