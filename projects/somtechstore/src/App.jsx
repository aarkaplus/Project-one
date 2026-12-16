
import { useEffect, useMemo, useState } from "react";
import "./styles.css";

const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    category: "Audio",
    price: 24.99,
    oldPrice: 34.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    description: "Premium wireless sound with comfortable ear cushions.",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "USB-C Multiport Hub",
    category: "Accessories",
    price: 19.99,
    oldPrice: 27.99,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=800",
    description: "Connect all your essential devices with one hub.",
    badge: "Popular",
  },
  {
    id: 3,
    name: "360° Spiral Phone Stand",
    category: "Accessories",
    price: 12.99,
    oldPrice: 17.99,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800",
    description: "A practical adjustable stand for your workspace.",
    badge: "",
  },
  {
    id: 4,
    name: "Smart Wireless Earbuds",
    category: "Audio",
    price: 29.99,
    oldPrice: 39.99,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800",
    description: "Enjoy clear sound and convenient wireless listening.",
    badge: "New",
  },
  {
    id: 5,
    name: "Tech Cleaning Kit",
    category: "Cleaning",
    price: 9.99,
    oldPrice: 14.99,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
    description: "Keep your screens and electronics clean.",
    badge: "",
  },
  {
    id: 6,
    name: "Wooden Headphone Stand",
    category: "Accessories",
    price: 16.99,
    oldPrice: 22.99,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800",
    description: "A stylish stand for your headphones and desk.",
    badge: "",
  },
];

const money = (value) => `$${value.toFixed(2)}`;

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [pendingSection, setPendingSection] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const delivery = cart.length ? 2 : 0;
  const total = subtotal + delivery;

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Scroll to a section after returning to Home if necessary.
  useEffect(() => {
    if (page === "home" && pendingSection) {
      const timer = setTimeout(() => {
        document.getElementById(pendingSection)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        setPendingSection("");
      }, 120);

      return () => clearTimeout(timer);
    }
  }, [page, pendingSection]);

  function navigate(target) {
    setPage(target);
    setMobileMenu(false);
    setPendingSection("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToSection(section) {
    setMobileMenu(false);

    if (page !== "home") {
      setPendingSection(section);
      setPage("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(section)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  function addToCart(product) {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...previous, { ...product, qty: 1 }];
    });
  }

  function updateQuantity(id, amount) {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + amount }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function removeItem(id) {
    setCart((previous) => previous.filter((item) => item.id !== id));
  }

  function handleCustomerChange(event) {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function submitOrder(event) {
    event.preventDefault();

    if (!cart.length) {
      navigate("cart");
      return;
    }

    const number = "ST-" + Date.now().toString().slice(-7);

    setOrderNumber(number);
    setCart([]);
    setCustomer({
      name: "",
      email: "",
      phone: "",
      address: "",
    });

    navigate("success");
  }

  return (
    <div className="store">

      {/* HEADER */}
      <header className="header">
        <div className="header-inner">

          <button className="brand" onClick={() => navigate("home")}>
            <span className="brand-icon">S</span>
            <span>
              SOMTECH<span className="brand-blue">STORE</span>
            </span>
          </button>

          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenu}
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`navigation ${mobileMenu ? "navigation-open" : ""}`}>
            <button
              className={page === "home" ? "nav-active" : ""}
              onClick={() => navigate("home")}
            >
              Home
            </button>

            <button onClick={() => goToSection("products")}>
              Products
            </button>

            <button onClick={() => goToSection("about")}>
              About
            </button>

            <button onClick={() => goToSection("contact")}>
              Contact
            </button>
          </nav>

          <button
            className="header-cart"
            onClick={() => navigate("cart")}
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M3 3h2l2.4 12.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 7H6" />
              <circle cx="10" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
            </svg>
            <span>Cart</span>
            <span className="cart-count">{cartCount}</span>
          </button>

        </div>
      </header>

      <main>

        {/* HOME PAGE */}
        {page === "home" && (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="eyebrow">WELCOME TO SOMTECHSTORE</span>

                <h1>
                  Technology That
                  <span>Makes Life Better.</span>
                </h1>

                <p>
                  Discover quality electronics, smart accessories
                  and everyday technology at affordable prices.
                </p>

                <button
                  className="primary-button"
                  onClick={() => goToSection("products")}
                >
                  Explore Products <span>→</span>
                </button>

                <div className="hero-features">
                  <span>✓ Quality Products</span>
                  <span>✓ Easy Shopping</span>
                  <span>✓ Great Prices</span>
                </div>
              </div>

              <div className="hero-image">
                <img
                  src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1100"
                  alt="Modern technology products"
                />
                <div className="hero-image-label">
                  <strong>Smart Technology</strong>
                  <span>Everything you need in one place.</span>
                </div>
              </div>
            </section>

            {/* BENEFITS */}
            <section className="benefits">
              <div className="benefit-item">
                <span className="benefit-icon">01</span>
                <div>
                  <h3>Quality Products</h3>
                  <p>Carefully selected technology products.</p>
                </div>
              </div>

              <div className="benefit-item">
                <span className="benefit-icon">02</span>
                <div>
                  <h3>Affordable Prices</h3>
                  <p>Great value for everyday technology.</p>
                </div>
              </div>

              <div className="benefit-item">
                <span className="benefit-icon">03</span>
                <div>
                  <h3>Easy Shopping</h3>
                  <p>A simple and convenient experience.</p>
                </div>
              </div>
            </section>

            {/* PRODUCTS */}
            <section className="products-section" id="products">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">OUR COLLECTION</span>
                  <h2>Explore Our Products</h2>
                  <p>Find the right technology for your lifestyle.</p>
                </div>

                <input
                  className="search-input"
                  type="search"
                  placeholder="Search products..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <div className="categories">
                {["All", "Audio", "Accessories", "Cleaning"].map((item) => (
                  <button
                    key={item}
                    className={category === item ? "category-active" : ""}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className="product-image">
                      {product.badge && (
                        <span className="product-badge">
                          {product.badge}
                        </span>
                      )}
                      <img src={product.image} alt={product.name} />
                    </div>

                    <div className="product-info">
                      <span className="product-category">
                        {product.category}
                      </span>

                      <h3>{product.name}</h3>
                      <p>{product.description}</p>

                      <div className="product-bottom">
                        <div className="product-prices">
                          <strong>{money(product.price)}</strong>
                          <del>{money(product.oldPrice)}</del>
                        </div>

                        <button
                          className="add-button"
                          onClick={() => addToCart(product)}
                        >
                          + Add to Cart
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <p className="empty-message">No products found.</p>
              )}
            </section>

            {/* ABOUT */}
            <section className="about-section" id="about">
              <div className="about-image">
                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000"
                  alt="Technology workspace"
                />
              </div>

              <div className="about-content">
                <span className="eyebrow">ABOUT SOMTECHSTORE</span>
                <h2>Smart Technology. Better Everyday Living.</h2>

                <p>
                  SomTechStore is an online technology store focused on
                  making everyday electronics and accessories easier
                  to discover and purchase.
                </p>

                <p>
                  Our goal is to provide a clean, convenient and
                  enjoyable shopping experience with products that
                  support your everyday needs.
                </p>

                <button
                  className="primary-button"
                  onClick={() => goToSection("contact")}
                >
                  Get in Touch →
                </button>
              </div>
            </section>

            {/* CONTACT FORM */}
            <section className="contact-section" id="contact">
              <div className="contact-heading">
                <span className="eyebrow">GET IN TOUCH</span>
                <h2>Let's Talk</h2>
                <p>
                  Have a question about our products? Send us a message.
                </p>
              </div>

              <form
                className="contact-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  alert("Thank you! Your message has been received.");
                  event.target.reset();
                }}
              >
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="How can we help?"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    placeholder="Write your message here..."
                    rows="5"
                    required
                  />
                </div>

                <button className="primary-button" type="submit">
                  Send Message →
                </button>
              </form>
            </section>
          </>
        )}

        {/* SHOPPING CART */}
        {page === "cart" && (
          <section className="cart-page">
            <div className="page-heading">
              <span className="eyebrow">YOUR SHOPPING BAG</span>
              <h1>Shopping Cart</h1>
              <p>Review your selected products before checkout.</p>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-cart-icon">🛒</div>
                <h2>Your cart is empty</h2>
                <p>You haven't added any products yet.</p>
                <button
                  className="primary-button"
                  onClick={() => navigate("home")}
                >
                  Explore Products →
                </button>
              </div>
            ) : (
              <div className="cart-layout">
                <div className="cart-items">
                  <div className="cart-table-heading">
                    <span>Product</span>
                    <span>Price</span>
                    <span>Quantity</span>
                    <span>Total</span>
                  </div>

                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-product">
                        <img src={item.image} alt={item.name} />
                        <div>
                          <h3>{item.name}</h3>
                          <span>{item.category}</span>
                          <button
                            className="remove-button"
                            onClick={() => removeItem(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      <strong>{money(item.price)}</strong>

                      <div className="quantity-control">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>

                      <strong>{money(item.price * item.qty)}</strong>
                    </div>
                  ))}

                  <button
                    className="text-button"
                    onClick={() => navigate("home")}
                  >
                    ← Continue Shopping
                  </button>
                </div>

                <aside className="cart-summary">
                  <h2>Order Summary</h2>

                  <div className="summary-line">
                    <span>Subtotal</span>
                    <strong>{money(subtotal)}</strong>
                  </div>

                  <div className="summary-line">
                    <span>Delivery</span>
                    <strong>{money(delivery)}</strong>
                  </div>

                  <div className="summary-total">
                    <span>Total</span>
                    <strong>{money(total)}</strong>
                  </div>

                  <button
                    className="checkout-button"
                    onClick={() => navigate("checkout")}
                  >
                    Proceed to Checkout →
                  </button>

                  <p className="secure-note">
                    Secure and convenient checkout.
                  </p>
                </aside>
              </div>
            )}
          </section>
        )}

        {/* CHECKOUT */}
        {page === "checkout" && (
          <section className="checkout-page">
            <div className="checkout-heading">
              <span className="eyebrow">SECURE CHECKOUT</span>
              <h1>Complete Your Order</h1>
              <p>Enter your details to complete your purchase.</p>
            </div>

            <button
              className="back-to-cart"
              onClick={() => navigate("cart")}
            >
              <span>←</span> Back to Shopping Cart
            </button>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Add products before proceeding to checkout.</p>
                <button
                  className="primary-button"
                  onClick={() => navigate("home")}
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="checkout-layout">
                <form
                  className="checkout-form"
                  onSubmit={submitOrder}
                >
                  <div className="checkout-card">
                    <div className="card-heading">
                      <span className="step-number">01</span>
                      <div>
                        <h2>Customer Information</h2>
                        <p>Enter your personal details below.</p>
                      </div>
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="customer-name">Full Name</label>
                      <input
                        id="customer-name"
                        name="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={customer.name}
                        onChange={handleCustomerChange}
                        required
                      />
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="customer-email">Email Address</label>
                      <input
                        id="customer-email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={customer.email}
                        onChange={handleCustomerChange}
                        required
                      />
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="customer-phone">Phone Number</label>
                      <input
                        id="customer-phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={customer.phone}
                        onChange={handleCustomerChange}
                        required
                      />
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="customer-address">Delivery Address</label>
                      <textarea
                        id="customer-address"
                        name="address"
                        rows="4"
                        placeholder="Enter your delivery address"
                        value={customer.address}
                        onChange={handleCustomerChange}
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="place-order-button"
                    >
                      Place Order — {money(total)}
                    </button>

                    <p className="demo-note">
                      Demo checkout: no real payment is processed and
                      orders are not sent to a store server.
                    </p>
                  </div>
                </form>

                <aside className="checkout-summary">
                  <h2>Your Order</h2>
                  <p className="summary-subtitle">
                    {cartCount} items in your shopping bag
                  </p>

                  <div className="checkout-products">
                    {cart.map((item) => (
                      <div className="checkout-product" key={item.id}>
                        <div className="checkout-product-image">
                          <img src={item.image} alt={item.name} />
                          <span>{item.qty}</span>
                        </div>

                        <div className="checkout-product-info">
                          <h3>{item.name}</h3>
                          <p>Qty: {item.qty}</p>
                        </div>

                        <strong>{money(item.price * item.qty)}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="summary-line">
                    <span>Subtotal</span>
                    <strong>{money(subtotal)}</strong>
                  </div>

                  <div className="summary-line">
                    <span>Delivery</span>
                    <strong>{money(delivery)}</strong>
                  </div>

                  <div className="summary-total">
                    <span>Total</span>
                    <strong>{money(total)}</strong>
                  </div>

                  <button
                    className="continue-shopping"
                    onClick={() => navigate("home")}
                  >
                    ← Continue Shopping
                  </button>

                  <div className="checkout-security">
                    <span>✓</span>
                    <p>Your order information is handled securely.</p>
                  </div>
                </aside>
              </div>
            )}
          </section>
        )}

        {/* ORDER CONFIRMATION */}
        {page === "success" && (
          <section className="success-page">
            <div className="success-card">
              <div className="success-icon">✓</div>
              <span className="eyebrow">ORDER CONFIRMED</span>
              <h1>Thank You for Your Order!</h1>
              <p>
                Your order has been placed successfully in this demo.
              </p>

              <div className="order-number">
                <span>Order Number</span>
                <strong>{orderNumber}</strong>
              </div>

              <button
                className="primary-button"
                onClick={() => navigate("home")}
              >
                Continue Shopping →
              </button>
            </div>
          </section>
        )}

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <h2>
              SOMTECH<span>STORE</span>
            </h2>
            <p>Smart Technology. Better Everyday Living.</p>
          </div>

          <div className="footer-links">
            <button onClick={() => navigate("home")}>Home</button>
            <button onClick={() => goToSection("products")}>Products</button>
            <button onClick={() => goToSection("about")}>About</button>
            <button onClick={() => goToSection("contact")}>Contact</button>
            <button onClick={() => navigate("cart")}>Shopping Cart</button>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} SomTechStore. All rights reserved.
        </div>
      </footer>

    </div>
  );
}

export default App;
