
import { useMemo, useState } from "react";
import "./styles.css";

const products = [
  {
    id: 1,
    name: "360° Spiral Phone Stand",
    category: "Phone Accessories",
    price: 12.99,
    oldPrice: 17.99,
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=900&q=85",
    description: "Enjoy comfortable hands-free viewing with an adjustable phone stand.",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "USB-C Multiport Hub",
    category: "Laptop & Desk",
    price: 18.5,
    oldPrice: 24,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=85",
    description: "Connect your essential devices with one compact USB-C hub.",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Tech Cleaning Kit",
    category: "Tech Cleaning",
    price: 7.99,
    oldPrice: 10.5,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=85",
    description: "Keep your everyday electronics clean and looking their best.",
    tag: "Great Value",
  },
  {
    id: 4,
    name: "Wooden Headphone Stand",
    category: "Laptop & Desk",
    price: 15,
    oldPrice: 19,
    image: "https://images.unsplash.com/photo-1593078166035-9b8e6c5c3b1a?auto=format&fit=crop&w=900&q=85",
    description: "Organize your desk with a stylish and practical headphone stand.",
    tag: "New",
  },
  {
    id: 5,
    name: "Bluetooth Sports Earphones",
    category: "Phone Accessories",
    price: 22,
    oldPrice: 29,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85",
    description: "Enjoy your favorite music while working, traveling or exercising.",
    tag: "Popular",
  },
  {
    id: 6,
    name: "Keyboard Cleaning Brush",
    category: "Tech Cleaning",
    price: 5.5,
    oldPrice: 7,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85",
    description: "Remove dust and dirt from your keyboard and hard-to-reach areas.",
    tag: "Budget Pick",
  },
];

const categories = [
  "All",
  "Phone Accessories",
  "Laptop & Desk",
  "Tech Cleaning",
];

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch =
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [query, category]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const addToCart = (product) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });

    setNotice(`${product.name} added to cart`);
    window.setTimeout(() => setNotice(""), 2500);
  };

  const changeQuantity = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const checkout = () => {
    if (!cart.length) return;

    alert(
      `Demo checkout successful!\nTotal: $${cartTotal.toFixed(2)}\n\nConnect a payment provider to accept real orders.`
    );

    setCart([]);
    setCartOpen(false);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="shell">

      {/* HEADER */}
      <header className="top">
        <a href="#home" className="brand" onClick={closeMobileMenu}>
          Som<span>Tech</span>Store
        </a>

        <nav className={`nav ${mobileMenuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={closeMobileMenu}>Home</a>
          <a href="#products" onClick={closeMobileMenu}>Products</a>
          <a href="#why-us" onClick={closeMobileMenu}>Why Us</a>
          <a href="#contact" onClick={closeMobileMenu}>Contact</a>
          <a
            href={`${import.meta.env.BASE_URL}`}
            className="back"
            onClick={closeMobileMenu}
          >
            Portfolio
          </a>
        </nav>

        <div className="header-actions">
          <button
            className="cart-button"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping cart"
          >
            <span>Cart</span>
            <span className="cart-count">{cartCount}</span>
          </button>

          <button
            className={`menu ${mobileMenuOpen ? "menu-active" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">SMART TECH. BETTER EVERYDAY.</span>

            <h1>
              Make your tech
              <br />
              work <span>smarter.</span>
            </h1>

            <p className="lead">
              Discover practical tech accessories designed to simplify
              your everyday life. Better setups start here.
            </p>

            <div className="hero-actions">
              <a href="#products" className="btn">
                Explore Products <span>→</span>
              </a>
              <a href="#why-us" className="text-link">
                Why SomTechStore?
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-item">
                <strong>Quality</strong>
                <span>Useful products</span>
              </div>
              <div className="trust-item">
                <strong>Smart Picks</strong>
                <span>Everyday essentials</span>
              </div>
              <div className="trust-item">
                <strong>Simple</strong>
                <span>Easy shopping</span>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=90"
              alt="Modern technology accessories on a desk"
            />
            <div className="image-label">
              <span>THE SMARTER SETUP</span>
              <strong>Upgrade your everyday.</strong>
            </div>
          </div>
        </section>

        {/* BENEFIT STRIP */}
        <section className="benefit-strip">
          <div>
            <span className="benefit-icon">01</span>
            <p>Practical Tech Accessories</p>
          </div>
          <div>
            <span className="benefit-icon">02</span>
            <p>Carefully Selected Products</p>
          </div>
          <div>
            <span className="benefit-icon">03</span>
            <p>Designed for Everyday Use</p>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="products-section wrap" id="products">
          <div className="section-head">
            <div>
              <span className="eyebrow">OUR COLLECTION</span>
              <h2>Explore our products</h2>
              <p className="muted">
                Useful accessories for your devices and workspace.
              </p>
            </div>

            <span className="product-count">
              {filteredProducts.length} Products
            </span>
          </div>

          <div className="toolbar">
            <input
              className="field"
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />

            <select
              className="select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="grid">
            {filteredProducts.map((product) => (
              <article className="card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="product-tag">{product.tag}</span>
                </div>

                <div className="product-info">
                  <span className="pill">{product.category}</span>

                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <div className="product-bottom">
                    <div className="price-group">
                      <span className="price">
                        ${product.price.toFixed(2)}
                      </span>
                      <del>${product.oldPrice.toFixed(2)}</del>
                    </div>

                    <button
                      className="btn add-button"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart +
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty">
              <h3>No products found</h3>
              <p>Try another search or category.</p>
              <button
                className="btn"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* WHY US */}
        <section className="why-section" id="why-us">
          <div className="wrap">
            <div className="why-heading">
              <span className="eyebrow">WHY SOMTECHSTORE</span>
              <h2>Technology made simple.</h2>
              <p>
                We focus on useful accessories that make your devices,
                workspace and daily routine better.
              </p>
            </div>

            <div className="why-grid">
              <div className="why-card">
                <span className="why-number">01</span>
                <h3>Useful Products</h3>
                <p>
                  Discover practical accessories selected for everyday
                  technology needs.
                </p>
              </div>

              <div className="why-card">
                <span className="why-number">02</span>
                <h3>Smart Choices</h3>
                <p>
                  Find simple solutions for your phone, laptop and
                  workspace.
                </p>
              </div>

              <div className="why-card">
                <span className="why-number">03</span>
                <h3>Easy Shopping</h3>
                <p>
                  Browse our collection, compare products and add
                  your favorites to your cart.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section wrap" id="contact">
          <div className="contact-content">
            <div>
              <span className="eyebrow">GET IN TOUCH</span>
              <h2>Need help choosing?</h2>
              <p>
                Have a question about our products? Get in touch with
                the SomTechStore team.
              </p>
            </div>

            <a
              className="btn contact-button"
              href="mailto:somtechstore6@gmail.com"
            >
              Contact Us →
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          Som<span>Tech</span>Store
        </a>

        <p>Smart technology for everyday life.</p>

        <span>© {new Date().getFullYear()} SomTechStore. All rights reserved.</span>
      </footer>

      {/* NOTIFICATION */}
      {notice && (
        <div className="notice">
          <span>✓</span> {notice}
        </div>
      )}

      {/* CART OVERLAY */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-header">
              <div>
                <span className="eyebrow">YOUR SHOPPING</span>
                <h2>Your Cart ({cartCount})</h2>
              </div>

              <button
                className="close-cart"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-cart-icon">🛍</div>
                <h3>Your cart is empty</h3>
                <p>Explore our products and find something useful.</p>
                <button
                  className="btn"
                  onClick={() => setCartOpen(false)}
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <strong>${item.price.toFixed(2)}</strong>

                        <div className="quantity">
                          <button
                            onClick={() => changeQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => changeQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="subtotal">
                    <span>Subtotal</span>
                    <strong>${cartTotal.toFixed(2)}</strong>
                  </div>

                  <p>Shipping and taxes are calculated at checkout.</p>

                  <button className="btn checkout-button" onClick={checkout}>
                    Continue to Checkout →
                  </button>

                  <button
                    className="continue-button"
                    onClick={() => setCartOpen(false)}
                  >
                    Continue Shopping
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
