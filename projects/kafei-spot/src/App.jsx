
import { useMemo, useState } from "react";
import "./styles.css";

// ==========================================
// KAFEI SPOT - MENU DATA
// ==========================================

const menuItems = [
  {
    id: 1,
    name: "Cappuccino",
    category: "Coffee",
    desc: "Espresso with silky steamed milk and a soft layer of foam.",
    price: 3.5,
    emoji: "☕",
    tag: "CUSTOMER FAVORITE",
  },
  {
    id: 2,
    name: "Iced Caramel Latte",
    category: "Coffee",
    desc: "Chilled espresso, fresh milk and a delicate caramel finish.",
    price: 4.2,
    emoji: "🧋",
    tag: "SIGNATURE",
  },
  {
    id: 3,
    name: "Butter Croissant",
    category: "Bakery",
    desc: "Golden, flaky pastry baked fresh for a lovely morning.",
    price: 2.8,
    emoji: "🥐",
    tag: "FRESH DAILY",
  },
  {
    id: 4,
    name: "Chocolate Muffin",
    category: "Bakery",
    desc: "Soft chocolate muffin with rich chocolate pieces.",
    price: 3.0,
    emoji: "🧁",
    tag: "BAKERY",
  },
  {
    id: 5,
    name: "Chicken Sandwich",
    category: "Meals",
    desc: "Grilled chicken, crisp greens and house sauce on toasted bread.",
    price: 6.5,
    emoji: "🥪",
    tag: "LUNCH PICK",
  },
  {
    id: 6,
    name: "Avocado Toast",
    category: "Meals",
    desc: "Creamy avocado, herbs and toasted sourdough.",
    price: 5.8,
    emoji: "🥑",
    tag: "FRESH",
  },
];

const categories = [
  "All",
  "Coffee",
  "Bakery",
  "Meals",
];

// ==========================================
// MAIN APPLICATION
// ==========================================

export default function App() {
  // APPLICATION STATE

  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState("");

  // ========================================
  // FILTER MENU ITEMS
  // ========================================

  const shown = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        category === "All" ||
        item.category === category;

      const matchesSearch = item.name
        .toLowerCase()
        .includes(query.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  // ========================================
  // CART CALCULATIONS
  // ========================================

  const count = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // ========================================
  // ADD ITEM TO CART
  // ========================================

  const add = (item) => {
    setCart((previousCart) => {
      const found = previousCart.find(
        (product) => product.id === item.id
      );

      if (found) {
        return previousCart.map((product) =>
          product.id === item.id
            ? { ...product, qty: product.qty + 1 }
            : product
        );
      }

      return [
        ...previousCart,
        { ...item, qty: 1 },
      ];
    });
  };

  // ========================================
  // CLEAR CART
  // ========================================

  const clearCart = () => {
    setCart([]);
  };

  // ========================================
  // SCROLL TO CART
  // ========================================

  const scrollToCart = () => {
    document
      .getElementById("cart")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  // ========================================
  // APPLICATION UI
  // ========================================

  return (
    <div className="shell">

      {/* ==================================
          HEADER / NAVIGATION
      ================================== */}

      <header className="top">

        <a className="brand" href="#home">
          Kafei<span>Spot.</span>
        </a>

        <nav className="nav">
          <a href="#menu">Our menu</a>
          <a href="#story">Our story</a>
          <a href="#visit">Visit us</a>

          <a className="back" href="/">
            ← Portfolio
          </a>
        </nav>

        <button
          className="btn"
          onClick={scrollToCart}
        >
          Cart · {count}
        </button>

      </header>

      {/* ==================================
          HERO SECTION
      ================================== */}

      <section className="hero" id="home">

        <div>

          <div className="eyebrow">
            GOOD COFFEE · GOOD MOMENTS
          </div>

          <h1>
            Your daily pause,
            <br />
            brewed beautifully.
          </h1>

          <p className="lead">
            Thoughtfully made coffee, fresh bites and
            a warm corner to make every moment a little
            better. Welcome to Kafei Spot.
          </p>

          <a className="btn" href="#menu">
            Explore the menu ↗
          </a>

        </div>

        <div className="hero-mark">
          ☕
        </div>

      </section>

      {/* ==================================
          MAIN MENU
      ================================== */}

      <main className="wrap" id="menu">

        {/* MENU HEADING */}

        <div className="section-head">

          <div>

            <div className="eyebrow">
              MADE FRESH, SERVED WITH CARE
            </div>

            <h2>Explore our menu</h2>

          </div>

          <span
            className="muted"
            style={{ fontSize: 12 }}
          >
            A little something for every mood.
          </span>

        </div>

        {/* SEARCH AND CATEGORY FILTER */}

        <div className="toolbar">

          <input
            className="field"
            placeholder="Search the menu..."
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
          />

          {categories.map((item) => (
            <button
              key={item}
              className={
                "btn " +
                (category === item ? "" : "secondary")
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}

        </div>

        {/* MENU PRODUCT CARDS */}

        <div className="grid">

          {shown.map((item) => (
            <article
              className="card"
              key={item.id}
            >

              <span className="pill">
                {item.tag}
              </span>

              <div
                style={{
                  fontSize: 35,
                  marginTop: 18,
                }}
              >
                {item.emoji}
              </div>

              <h3>{item.name}</h3>

              <p>{item.desc}</p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 18,
                }}
              >

                <span className="price">
                  ${item.price.toFixed(2)}
                </span>

                <button
                  className="btn"
                  onClick={() => add(item)}
                >
                  Add to order +
                </button>

              </div>

            </article>
          ))}

          {shown.length === 0 && (
            <div className="empty">
              No menu items found.
            </div>
          )}

        </div>

        {/* ==================================
            SHOPPING CART
        ================================== */}

        <section
          id="cart"
          style={{ marginTop: 44 }}
        >

          <div className="section-head">

            <h2>Your order</h2>

            <strong>{count} items</strong>

          </div>

          <div className="card">

            {cart.length === 0 ? (

              <p className="empty">
                Your order is empty. Add something
                delicious from the menu.
              </p>

            ) : (

              <>

                {/* CART ITEMS */}

                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "10px 0",
                      borderBottom: "1px solid #eee",
                      fontSize: 13,
                    }}
                  >

                    <span>
                      {item.name} × {item.qty}
                    </span>

                    <b>
                      $
                      {(
                        item.price * item.qty
                      ).toFixed(2)}
                    </b>

                  </div>
                ))}

                {/* TOTAL PRICE */}

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    paddingTop: 18,
                  }}
                >

                  <b>Total</b>

                  <b className="price">
                    ${total.toFixed(2)}
                  </b>

                </div>

                <p className="muted">
                  Demo ordering experience. No payment
                  or restaurant order system is connected.
                </p>

                {/* CLEAR CART BUTTON */}

                <button
                  className="btn secondary"
                  onClick={clearCart}
                >
                  Clear order
                </button>

              </>

            )}

          </div>

        </section>

        {/* ==================================
            OUR STORY
        ================================== */}

        <section
          id="story"
          style={{ marginTop: 50 }}
        >

          <div className="card">

            <div className="eyebrow">
              OUR STORY
            </div>

            <h2 style={{ fontFamily: "Manrope" }}>
              Made for good moments.
            </h2>

            <p>
              At Kafei Spot, we believe great coffee
              is about more than a cup. It is a reason
              to pause, connect and enjoy the everyday.
            </p>

          </div>

        </section>

        {/* ==================================
            VISIT US
        ================================== */}

        <section
          id="visit"
          style={{ marginTop: 20 }}
        >

          <div className="card">

            <h3>Come say hello</h3>

            <p>
              Opening hours and location can be added
              when the real cafe details are ready.
            </p>

          </div>

        </section>

      </main>

      {/* ==================================
          FOOTER
      ================================== */}

      <footer className="footer">

        <span>
          © 2026 Kafei Spot
        </span>

        <a href="/">
          Back to developer portfolio ↗
        </a>

      </footer>

    </div>
  );
}
