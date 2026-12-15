
import { useMemo, useState } from "react";
import "./styles.css";

// ==========================================
// SOMTECHSTORE - PRODUCT DATA
// ==========================================

const products = [
  {
    id: 1,
    name: "360° Spiral Phone Stand",
    category: "Phone Accessories",
    price: 12.99,
    old: 17.99,
    icon: "📱",
    desc: "Flexible viewing angles for hands-free phone and tablet use.",
  },
  {
    id: 2,
    name: "USB-C Multiport Hub",
    category: "Laptop & Desk",
    price: 18.5,
    old: 24.0,
    icon: "🔌",
    desc: "Add useful connections to your everyday laptop setup.",
  },
  {
    id: 3,
    name: "Tech Cleaning Kit",
    category: "Tech Cleaning",
    price: 7.99,
    old: 10.5,
    icon: "🧼",
    desc: "A compact kit to keep keyboards, screens and earbuds clean.",
  },
  {
    id: 4,
    name: "Wooden Headphone Stand",
    category: "Laptop & Desk",
    price: 15.0,
    old: 19.0,
    icon: "🎧",
    desc: "Keep your headphones stored neatly on your desk.",
  },
  {
    id: 5,
    name: "Bluetooth Sports Earphones",
    category: "Phone Accessories",
    price: 22.0,
    old: 29.0,
    icon: "🎵",
    desc: "Lightweight wireless audio for everyday movement.",
  },
  {
    id: 6,
    name: "Keyboard Cleaning Brush",
    category: "Tech Cleaning",
    price: 5.5,
    old: 7.0,
    icon: "🖌️",
    desc: "Reach small spaces and remove everyday desk dust.",
  },
];

// ==========================================
// PRODUCT CATEGORIES
// ==========================================

const categories = [
  "All",
  "Phone Accessories",
  "Laptop & Desk",
  "Tech Cleaning",
];

// ==========================================
// MAIN APPLICATION
// ==========================================

export default function App() {
  // APPLICATION STATE

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);

  // ========================================
  // SEARCH AND FILTER PRODUCTS
  // ========================================

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" ||
        product.category === category;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(query.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  // ========================================
  // CART CALCULATIONS
  // ========================================

  const count = cart.reduce(
    (total, product) => total + product.qty,
    0
  );

  const total = cart.reduce(
    (sum, product) =>
      sum + product.price * product.qty,
    0
  );

  // ========================================
  // ADD PRODUCT TO CART
  // ========================================

  const add = (product) => {
    setCart((previousCart) => {
      const found = previousCart.find(
        (item) => item.id === product.id
      );

      if (found) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [
        ...previousCart,
        { ...product, qty: 1 },
      ];
    });
  };

  // ========================================
  // CHANGE PRODUCT QUANTITY
  // ========================================

  const change = (id, delta) => {
    setCart((previousCart) =>
      previousCart
        .map((product) =>
          product.id === id
            ? {
                ...product,
                qty: product.qty + delta,
              }
            : product
        )
        .filter((product) => product.qty > 0)
    );
  };

  // ========================================
  // CHECKOUT
  // ========================================

  const checkout = () => {
    alert(
      "Demo only: checkout/payment gateway is not connected."
    );
  };

  // ========================================
  // MAIN USER INTERFACE
  // ========================================

  return (
    <div className="shell">

      {/* ==================================
          HEADER / NAVIGATION
      ================================== */}

      <header className="top">

        <a className="brand" href="#home">
          Som<span>Tech</span>Store.
        </a>

        <nav className="nav">
          <a href="#products">Products</a>
          <a href="#benefits">Why us</a>

          <a className="back" href="/">
            ← Portfolio
          </a>
        </nav>

        <button
          className="btn"
          onClick={() => setOpen(!open)}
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
            SMART TECH · EVERYDAY VALUE
          </div>

          <h1>
            Make your tech
            <br />
            work smarter.
          </h1>

          <p className="lead">
            Useful accessories for your phone,
            laptop and workspace. Discover practical
            picks designed to make everyday
            technology easier.
          </p>

          <a className="btn" href="#products">
            Shop collection ↗
          </a>

        </div>

        <div className="hero-mark">
          ⌘
        </div>

      </section>

      {/* ==================================
          PRODUCT COLLECTION
      ================================== */}

      <main className="wrap" id="products">

        {/* SECTION HEADING */}

        <div className="section-head">

          <div>

            <div className="eyebrow">
              THE EVERYDAY TECH EDIT
            </div>

            <h2>Featured products</h2>

          </div>

          <span
            className="muted"
            style={{ fontSize: 12 }}
          >
            {filtered.length} products
          </span>

        </div>

        {/* SEARCH AND CATEGORY FILTER */}

        <div className="toolbar">

          <input
            className="field"
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            placeholder="Search products..."
          />

          {categories.map((item) => (
            <button
              key={item}
              className={
                "btn " +
                (category === item
                  ? ""
                  : "secondary")
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}

        </div>

        {/* PRODUCT GRID */}

        <div className="grid">

          {filtered.map((product) => (
            <article
              className="card"
              key={product.id}
            >

              {/* PRODUCT IMAGE AREA */}

              <div
                style={{
                  height: 135,
                  borderRadius: 13,
                  background: "#f0f5ff",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 55,
                }}
              >
                {product.icon}
              </div>

              {/* PRODUCT CATEGORY */}

              <p
                className="eyebrow"
                style={{ marginTop: 18 }}
              >
                {product.category}
              </p>

              {/* PRODUCT INFORMATION */}

              <h3>{product.name}</h3>

              <p>{product.desc}</p>

              {/* PRODUCT PRICE */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  margin: "15px 0",
                }}
              >

                <span className="price">
                  ${product.price.toFixed(2)}
                </span>

                <del
                  className="muted"
                  style={{ fontSize: 12 }}
                >
                  ${product.old.toFixed(2)}
                </del>

              </div>

              {/* ADD TO CART */}

              <button
                className="btn"
                onClick={() => add(product)}
              >
                Add to cart +
              </button>

            </article>
          ))}

          {/* EMPTY SEARCH RESULTS */}

          {filtered.length === 0 && (
            <div className="empty">
              No products found. Try another search.
            </div>
          )}

        </div>

        {/* ==================================
            WHY CHOOSE US
        ================================== */}

        <section
          id="benefits"
          style={{ marginTop: 48 }}
        >

          <div className="grid">

            <article className="card">

              <div className="eyebrow">
                01 · PRACTICAL
              </div>

              <h3>Useful by design</h3>

              <p>
                Products selected to solve small
                everyday tech problems.
              </p>

            </article>

            <article className="card">

              <div className="eyebrow">
                02 · SIMPLE
              </div>

              <h3>Easy shopping</h3>

              <p>
                Clear categories and quick
                product discovery.
              </p>

            </article>

            <article className="card">

              <div className="eyebrow">
                03 · VALUE
              </div>

              <h3>Everyday value</h3>

              <p>
                Functional accessories for your
                daily setup.
              </p>

            </article>

          </div>

        </section>

      </main>

      {/* ==================================
          SHOPPING CART DRAWER
      ================================== */}

      {open && (

        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#11182788",
            zIndex: 30,
            display: "flex",
            justifyContent: "end",
          }}
          onClick={() => setOpen(false)}
        >

          <aside
            onClick={(event) =>
              event.stopPropagation()
            }
            style={{
              background: "#fff",
              width: "min(420px, 100%)",
              height: "100%",
              padding: 25,
              overflow: "auto",
            }}
          >

            {/* CART HEADER */}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
              }}
            >

              <h2 style={{ fontFamily: "Manrope" }}>
                Your cart ({count})
              </h2>

              <button
                className="btn secondary"
                onClick={() => setOpen(false)}
              >
                Close
              </button>

            </div>

            {/* EMPTY CART */}

            {cart.length === 0 ? (

              <p className="empty">
                Your cart is empty.
              </p>

            ) : (

              /* CART PRODUCTS */

              cart.map((product) => (

                <div
                  key={product.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                    padding: "16px 0",
                    borderBottom: "1px solid #eee",
                  }}
                >

                  <div>

                    <b style={{ fontSize: 13 }}>
                      {product.name}
                    </b>

                    <p className="muted">
                      ${product.price.toFixed(2)} each
                    </p>

                    {/* QUANTITY CONTROLS */}

                    <button
                      className="btn secondary"
                      onClick={() =>
                        change(product.id, -1)
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <b style={{ margin: "0 10px" }}>
                      {product.qty}
                    </b>

                    <button
                      className="btn secondary"
                      onClick={() =>
                        change(product.id, 1)
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>

                  {/* ITEM TOTAL */}

                  <b>
                    $
                    {(
                      product.price * product.qty
                    ).toFixed(2)}
                  </b>

                </div>

              ))

            )}

            {/* CART TOTAL */}

            <h3>
              Total: ${total.toFixed(2)}
            </h3>

            {/* CHECKOUT */}

            <button
              className="btn"
              style={{ width: "100%" }}
              onClick={checkout}
            >
              Proceed to checkout
            </button>

            <p
              className="muted"
              style={{ fontSize: 11 }}
            >
              Demo storefront only. No live payments
              or order backend.
            </p>

          </aside>

        </div>

      )}

      {/* ==================================
          FOOTER
      ================================== */}

      <footer className="footer">

        <span>
          © 2026 SomTechStore
        </span>

        <a href="/">
          Back to developer portfolio ↗
        </a>

      </footer>

    </div>
  );
}
