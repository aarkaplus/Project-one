
import { useMemo, useState } from "react";
import "./styles.css";

const menuItems = [
  {
    id: 1,
    name: "Classic Cappuccino",
    category: "Coffee",
    description: "Rich espresso with silky steamed milk and a soft layer of foam.",
    price: 3.5,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Caramel Latte",
    category: "Coffee",
    description: "Smooth espresso, creamy milk and a touch of caramel sweetness.",
    price: 4,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Butter Croissant",
    category: "Bakery",
    description: "Golden, flaky pastry baked fresh for a perfect morning treat.",
    price: 2.5,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Chocolate Cake",
    category: "Dessert",
    description: "Rich chocolate layers with a smooth, indulgent finish.",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Iced Coffee",
    category: "Coffee",
    description: "Refreshing chilled coffee poured over ice.",
    price: 3.75,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Morning Toast",
    category: "Breakfast",
    description: "Fresh toast topped with delicious ingredients.",
    price: 5,
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=900&q=80",
  },
];

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [messageSent, setMessageSent] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const delivery = cart.length > 0 ? 1 : 0;
  const total = subtotal + delivery;

  const filteredItems =
    category === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === category);

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  const goToMenu = () => {
    setPage("home");
    setCartOpen(false);
    setMenuOpen(false);

    setTimeout(() => {
      document.getElementById("menu")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const goToCheckout = () => {
    if (cart.length === 0) return;

    setCartOpen(false);
    setPage("checkout");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToCart = () => {
    setPage("home");
    setCartOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;

    setCustomer((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const submitOrder = (event) => {
    event.preventDefault();

    if (cart.length === 0) return;

    setOrderPlaced(true);
    setPage("success");
    setCart([]);
    setCartOpen(false);

    setCustomer({
      name: "",
      phone: "",
      address: "",
      notes: "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    setMessageSent(true);
    event.target.reset();
  };

  const navigation = [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavigation = (event, href) => {
    event.preventDefault();
    setPage("home");
    setCartOpen(false);
    setMenuOpen(false);

    setTimeout(() => {
      if (href === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.querySelector(href)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 100);
  };

  return (
    <div className="kafei-app">

      {/* NAVBAR */}
      <header className="navbar">
        <a
          href="#home"
          className="brand"
          onClick={(event) => handleNavigation(event, "#home")}
        >
          <span className="brand-icon">K</span>
          <span>Kafei <b>Spot</b></span>
        </a>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navigation.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(event) =>
                handleNavigation(event, link.href)
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="cart-nav-button"
            onClick={() => {
              setPage("home");
              setCartOpen(true);
              setMenuOpen(false);
            }}
          >
            <span className="cart-label">Cart</span>
            <span className="cart-count">{cartCount}</span>
          </button>

          <button className="order-nav-button" onClick={goToMenu}>
            Order Now <span>→</span>
          </button>
        </div>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      {/* HOME PAGE */}
      {page === "home" && (
        <main>

          {/* HERO */}
          <section className="hero" id="home">
            <div className="hero-overlay"></div>

            <div className="hero-content">
              <span className="eyebrow">
                WELCOME TO KAFEI SPOT
              </span>

              <h1>
                Serving the <span>taste</span> of
                <br /> Perfection.
              </h1>

              <p>
                Enjoy delicious coffee, freshly prepared bites
                and a cozy atmosphere. Your perfect moment
                begins with a cup at Kafei Spot.
              </p>

              <button className="primary-button" onClick={goToMenu}>
                Explore Menu <span>→</span>
              </button>

              <div className="hero-features">
                <span>✦ Freshly brewed daily</span>
                <span>✦ Made with love</span>
              </div>
            </div>
          </section>

          {/* MENU */}
          <section className="menu-section" id="menu">
            <div className="section-heading">
              <span className="eyebrow">OUR FAVORITES</span>
              <h2>Explore Our Menu</h2>
              <p>A little something for every craving.</p>
            </div>

            <div className="category-filter">
              {["All", "Coffee", "Bakery", "Dessert", "Breakfast"].map(
                (item) => (
                  <button
                    key={item}
                    className={category === item ? "active" : ""}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            <div className="menu-grid">
              {filteredItems.map((product) => (
                <article className="menu-card" key={product.id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    <span className="product-category">
                      {product.category}
                    </span>
                  </div>

                  <div className="menu-info">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>

                    <div className="price-row">
                      <span className="price">
                        ${product.price.toFixed(2)}
                      </span>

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
          </section>

          {/* ABOUT */}
          <section className="about-section" id="about">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80"
                alt="Barista preparing fresh coffee"
              />
            </div>

            <div className="about-content">
              <span className="eyebrow">OUR STORY</span>

              <h2>
                A warm cup.
                <br />
                A happy moment.
              </h2>

              <p>
                At Kafei Spot, coffee is more than a drink.
                It's a reason to slow down, connect and enjoy
                the moment. We bring together fresh ingredients,
                thoughtful preparation and a welcoming space.
              </p>

              <button className="primary-button" onClick={goToMenu}>
                Discover Our Menu →
              </button>

              <div className="about-features">
                <div>
                  <strong>Fresh</strong>
                  <span>Quality ingredients</span>
                </div>
                <div>
                  <strong>Cozy</strong>
                  <span>Warm atmosphere</span>
                </div>
                <div>
                  <strong>Daily</strong>
                  <span>Made with care</span>
                </div>
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section className="contact-section" id="contact">
            <div className="section-heading">
              <span className="eyebrow">SAY HELLO</span>
              <h2>Come By or Get in Touch</h2>
              <p>We'd love to serve you your next favorite cup.</p>
            </div>

            <div className="contact-box">
              <div className="contact-info">
                <h3>Kafei Spot</h3>
                <p>
                  Good coffee, good food, good company.
                  Stop by and make yourself at home.
                </p>

                <div className="contact-detail">
                  <span>Location</span>
                  <strong>Your café address</strong>
                </div>

                <div className="contact-detail">
                  <span>Phone</span>
                  <strong>Your phone number</strong>
                </div>

                <div className="contact-detail">
                  <span>Opening Hours</span>
                  <strong>Daily · 7:00 AM – 10:00 PM</strong>
                </div>
              </div>

              <form
                className="contact-form"
                onSubmit={handleContactSubmit}
              >
                <input
                  type="text"
                  placeholder="Your name"
                  aria-label="Your name"
                  required
                />

                <input
                  type="email"
                  placeholder="Your email"
                  aria-label="Your email"
                  required
                />

                <textarea
                  placeholder="Your message"
                  rows="5"
                  aria-label="Your message"
                  required
                ></textarea>

                <button type="submit" className="primary-button">
                  Send Message →
                </button>

                {messageSent && (
                  <p className="form-success">
                    Thank you! Your message has been submitted.
                  </p>
                )}
              </form>
            </div>
          </section>
        </main>
      )}

      {/* CHECKOUT PAGE */}
      {page === "checkout" && (
        <main className="checkout-page">
          <div className="checkout-heading">
            <span className="eyebrow">KAFEI SPOT ORDERING</span>
            <h1>Secure Checkout</h1>
            <p>Complete your details to place your order.</p>
          </div>

          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={submitOrder}>
              <div className="checkout-step">
                01 — CUSTOMER DETAILS
              </div>

              <h2>Delivery Information</h2>

              <label htmlFor="customer-name">Full Name</label>
              <input
                id="customer-name"
                type="text"
                name="name"
                placeholder="Your full name"
                value={customer.name}
                onChange={handleCustomerChange}
                required
              />

              <label htmlFor="customer-phone">Phone Number</label>
              <input
                id="customer-phone"
                type="tel"
                name="phone"
                placeholder="+252..."
                value={customer.phone}
                onChange={handleCustomerChange}
                required
              />

              <label htmlFor="customer-address">
                Delivery Address
              </label>
              <textarea
                id="customer-address"
                name="address"
                placeholder="Enter your delivery address"
                value={customer.address}
                onChange={handleCustomerChange}
                required
              />

              <label htmlFor="customer-notes">
                Order Notes (Optional)
              </label>
              <textarea
                id="customer-notes"
                name="notes"
                placeholder="Any special instructions?"
                value={customer.notes}
                onChange={handleCustomerChange}
              />

              <button type="submit" className="place-order-button">
                Place My Order — ${total.toFixed(2)}
              </button>

              <button
                type="button"
                className="back-menu-button"
                onClick={backToCart}
              >
                ← Back to Cart
              </button>
            </form>

            <aside className="order-summary">
              <h2>Your Order</h2>

              {cart.map((item) => (
                <div className="summary-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h4>{item.name}</h4>
                    <span>Qty: {item.quantity}</span>
                  </div>

                  <strong>
                    ${(item.price * item.quantity).toFixed(2)}
                  </strong>
                </div>
              ))}

              <div className="summary-line">
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <div className="summary-line">
                <span>Delivery</span>
                <strong>${delivery.toFixed(2)}</strong>
              </div>

              <div className="summary-line total-line">
                <span>Total</span>
                <strong>${total.toFixed(2)}</strong>
              </div>

              <p className="secure-note">
                Your order details will be reviewed before confirmation.
              </p>
            </aside>
          </div>
        </main>
      )}

      {/* SUCCESS PAGE */}
      {page === "success" && orderPlaced && (
        <main className="success-page">
          <div className="success-card">
            <div className="success-icon">✓</div>
            <span className="eyebrow">KAFEI SPOT</span>
            <h1>Thank You!</h1>
            <p>
              Your order details have been submitted successfully.
              This is a frontend demo; no payment or restaurant
              notification is processed yet.
            </p>

            <button className="primary-button" onClick={goToMenu}>
              Back to Menu →
            </button>
          </div>
        </main>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <span>© 2026 <b>Kafei Spot</b>. All rights reserved.</span>
        <span>Made with care and coffee.</span>
      </footer>

      {/* CART DRAWER */}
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
                <span className="eyebrow">YOUR SELECTION</span>
                <h2>Shopping Bag ({cartCount})</h2>
              </div>

              <button
                className="close-cart"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                ×
              </button>
            </div>

            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-cart-icon">0</div>
                  <h3>Your bag is empty</h3>
                  <p>Add something delicious from our menu.</p>

                  <button
                    className="primary-button"
                    onClick={goToMenu}
                  >
                    Explore Menu →
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-info">
                      <h3>{item.name}</h3>
                      <strong>${item.price.toFixed(2)}</strong>

                      <div className="quantity-controls">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease ${item.name}`}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-actions">
                      <strong>
                        ${(item.price * item.quantity).toFixed(2)}
                      </strong>

                      <button
                        className="remove-button"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-bottom">
                <div className="cart-subtotal">
                  <span>Subtotal</span>
                  <strong>${subtotal.toFixed(2)}</strong>
                </div>

                <button
                  className="checkout-button"
                  onClick={goToCheckout}
                >
                  Proceed to Checkout <span>→</span>
                </button>

                <button
                  className="continue-shopping"
                  onClick={() => setCartOpen(false)}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
