
import { useMemo, useState } from "react";
import "./styles.css";

const menuItems = [
  {
    id: 1,
    name: "Cappuccino",
    category: "Coffee",
    desc: "Rich espresso with steamed milk and silky foam.",
    price: 3.5,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=900&q=85",
  },
  {
    id: 2,
    name: "Iced Caramel Latte",
    category: "Coffee",
    desc: "Smooth espresso, cold milk and sweet caramel.",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&q=85",
  },
  {
    id: 3,
    name: "Butter Croissant",
    category: "Bakery",
    desc: "Freshly baked, golden and beautifully flaky.",
    price: 2.8,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=85",
  },
  {
    id: 4,
    name: "Chocolate Muffin",
    category: "Bakery",
    desc: "Soft chocolate muffin made for sweet moments.",
    price: 3,
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=900&q=85",
  },
  {
    id: 5,
    name: "Chicken Sandwich",
    category: "Meals",
    desc: "Fresh bread filled with delicious seasoned chicken.",
    price: 6.5,
    image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=900&q=85",
  },
  {
    id: 6,
    name: "Avocado Toast",
    category: "Meals",
    desc: "Fresh avocado on toasted artisan bread.",
    price: 5.5,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&q=85",
  },
];

const categories = ["All", "Coffee", "Bakery", "Meals"];

function App() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const matchesSearch = item.name
        .toLowerCase()
        .includes(query.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(id, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function scrollToCart() {
    document.getElementById("cart")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function closeMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <div className="shell">
      {/* HEADER */}
      <header className="top">
        <a className="brand" href="#home" onClick={closeMenu}>
          Kafei<span>Spot.</span>
        </a>

        <button
          className={`menu-toggle ${mobileMenuOpen ? "active" : ""}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${mobileMenuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#menu" onClick={closeMenu}>Menu</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact Us</a>
        </nav>

        <button className="btn header-cart" onClick={scrollToCart}>
          Cart ({count})
        </button>
      </header>

      {mobileMenuOpen && (
        <button
          className="nav-overlay"
          aria-label="Close navigation"
          onClick={closeMenu}
        />
      )}

      {/* HOME */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">WELCOME TO KAFEI SPOT</span>

          <h1>
            Good Coffee.
            <br />
            Beautiful Moments.
          </h1>

          <p className="lead">
            Discover carefully crafted coffee, fresh bakery treats,
            and delicious meals in a warm and welcoming atmosphere.
          </p>

          <div className="hero-actions">
            <a className="btn hero-btn" href="#menu">
              Explore Our Menu
            </a>
            <a className="text-link" href="#about">
              Discover Our Story
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1400&q=90"
            alt="Freshly prepared specialty coffee"
          />
          <div className="image-caption">
            <span>MADE WITH PASSION</span>
            <strong>Your Daily Coffee Destination</strong>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="menu-section section" id="menu">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FRESHLY PREPARED</span>
            <h2>Explore Our Menu</h2>
            <p>Delicious choices made fresh for every moment.</p>
          </div>
        </div>

        <div className="toolbar">
          <input
            className="field"
            type="search"
            placeholder="Search our menu..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={`filter-btn ${
                  category === item ? "selected" : ""
                }`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid">
          {filteredItems.map((item) => (
            <article className="product-card" key={item.id}>
              <div className="product-image">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="product-category">{item.category}</span>
              </div>

              <div className="product-info">
                <div className="product-title">
                  <h3>{item.name}</h3>
                  <span className="price">${item.price.toFixed(2)}</span>
                </div>

                <p>{item.desc}</p>

                <button
                  className="btn add-btn"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="empty">No menu items found. Try another search.</p>
        )}
      </section>

      {/* ABOUT */}
      <section className="about-section section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200&q=90"
            alt="Warm and welcoming coffee shop interior"
            loading="lazy"
          />
        </div>

        <div className="about-content">
          <span className="eyebrow">OUR STORY</span>
          <h2>A Place to Slow Down and Enjoy.</h2>

          <p>
            At Kafei Spot, we believe great coffee brings people together.
            Our passion is serving quality coffee, fresh food and memorable
            experiences in a comfortable space.
          </p>

          <p>
            Whether you are meeting friends, working or taking a quiet
            moment for yourself, there is always a place for you here.
          </p>

          <a className="btn" href="#contact">
            Visit Kafei Spot
          </a>
        </div>
      </section>

      {/* CART */}
      <section className="cart-section section" id="cart">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR SELECTION</span>
            <h2>Your Shopping Cart</h2>
            <p>Review the items you have selected.</p>
          </div>
        </div>

        <div className="cart-box">
          {cart.length === 0 ? (
            <div className="empty">
              <h3>Your cart is empty</h3>
              <p>Explore our menu and add something delicious.</p>
              <a className="btn" href="#menu">Browse Menu</a>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-info">
                      <h3>{item.name}</h3>
                      <p>${item.price.toFixed(2)} each</p>
                    </div>

                    <div className="quantity-control">
                      <button onClick={() => changeQuantity(item.id, -1)}>
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)}>
                        +
                      </button>
                    </div>

                    <strong>
                      ${(item.price * item.quantity).toFixed(2)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="cart-total">
                <span>Total</span>
                <strong>${total.toFixed(2)}</strong>
              </div>

              <button className="btn clear-btn" onClick={() => setCart([])}>
                Clear Cart
              </button>
            </>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section section" id="contact">
        <div className="contact-content">
          <span className="eyebrow">COME SAY HELLO</span>
          <h2>We Would Love to See You.</h2>
          <p>
            Great coffee, delicious food and a welcoming atmosphere
            are waiting for you at Kafei Spot.
          </p>

          <div className="contact-details">
            <div>
              <span>LOCATION</span>
              <strong>Visit us at our coffee shop</strong>
            </div>
            <div>
              <span>EMAIL</span>
              <strong>hello@kafeispot.com</strong>
            </div>
            <div>
              <span>OPENING HOURS</span>
              <strong>Monday – Sunday</strong>
            </div>
          </div>
        </div>

        <div className="contact-image">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=90"
            alt="Barista preparing fresh coffee"
            loading="lazy"
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a className="brand" href="#home">
          Kafei<span>Spot.</span>
        </a>

        <p>Crafted with passion. Served with love.</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact Us</a>
        </div>

        <small>© {new Date().getFullYear()} Kafei Spot. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
