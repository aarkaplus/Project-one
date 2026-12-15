
import { useMemo, useState } from "react";
import "./styles.css";

// ==========================================
// INITIAL DATA
// ==========================================

const initialOrders = [
  {
    id: "ORD-1048",
    customer: "Amina Yusuf",
    product: "Wireless Earphones",
    date: "Dec 12, 2026",
    amount: 49,
    status: "Paid",
  },
  {
    id: "ORD-1047",
    customer: "Ahmed Ali",
    product: "USB-C Multiport Hub",
    date: "Dec 12, 2026",
    amount: 18.5,
    status: "Pending",
  },
  {
    id: "ORD-1046",
    customer: "Hassan Omar",
    product: "Phone Stand",
    date: "Dec 11, 2026",
    amount: 12.99,
    status: "Paid",
  },
  {
    id: "ORD-1045",
    customer: "Fatima Noor",
    product: "Cleaning Kit",
    date: "Dec 11, 2026",
    amount: 7.99,
    status: "Processing",
  },
  {
    id: "ORD-1044",
    customer: "Abdi Mohamed",
    product: "Headphone Stand",
    date: "Dec 10, 2026",
    amount: 15,
    status: "Paid",
  },
];

const initialInventory = [
  {
    name: "360° Spiral Phone Stand",
    sku: "ST-001",
    stock: 42,
    price: 12.99,
  },
  {
    name: "USB-C Multiport Hub",
    sku: "ST-002",
    stock: 18,
    price: 18.5,
  },
  {
    name: "Tech Cleaning Kit",
    sku: "ST-003",
    stock: 7,
    price: 7.99,
  },
  {
    name: "Wooden Headphone Stand",
    sku: "ST-004",
    stock: 25,
    price: 15,
  },
];

const navigation = [
  { name: "Overview", icon: "▦" },
  { name: "Orders", icon: "▤" },
  { name: "Products", icon: "□" },
  { name: "Customers", icon: "♙" },
  { name: "Analytics", icon: "⌁" },
  { name: "Settings", icon: "⚙" },
];

// ==========================================
// MAIN APPLICATION
// ==========================================

export default function App() {
  const [tab, setTab] = useState("Overview");

  const [orders, setOrders] = useState(initialOrders);
  const [products, setProducts] = useState(initialInventory);

  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const [modal, setModal] = useState(false);
  const [name, setName] = useState("");
  const [stock, setStock] = useState("10");

  // MOBILE MENU
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const visibleOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesFilter =
        filter === "All" || order.status === filter;

      const searchText =
        `${order.id} ${order.customer} ${order.product}`.toLowerCase();

      const matchesSearch = searchText.includes(
        query.toLowerCase()
      );

      return matchesFilter && matchesSearch;
    });
  }, [orders, filter, query]);

  // ========================================
  // UPDATE ORDER STATUS
  // ========================================

  const updateStatus = (id, status) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === id
          ? { ...order, status }
          : order
      )
    );
  };

  // ========================================
  // ADD NEW PRODUCT
  // ========================================

  const addProduct = () => {
    if (!name.trim()) return;

    const newProduct = {
      name: name.trim(),
      sku: `ST-${String(products.length + 1).padStart(3, "0")}`,
      stock: Math.max(0, Number(stock) || 0),
      price: 0,
    };

    setProducts((previousProducts) => [
      ...previousProducts,
      newProduct,
    ]);

    setName("");
    setStock("10");
    setModal(false);
  };

  // ========================================
  // CLOSE MOBILE MENU
  // ========================================

  const selectTab = (tabName) => {
    setTab(tabName);
    setMobileMenuOpen(false);
  };

  // ========================================
  // DASHBOARD LAYOUT
  // ========================================

  return (
    <div className="shell">

      {/* MOBILE MENU OVERLAY */}

      {mobileMenuOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`sidebar ${
          mobileMenuOpen ? "sidebar-open" : ""
        }`}
        style={{
          background: "#111b32",
          color: "#fff",
          padding: "26px 18px",
        }}
      >
        <a
          className="brand"
          href="#"
          style={{ color: "#fff" }}
        >
          Commerce<span>OS</span>
        </a>

        <p
          style={{
            fontSize: 10,
            color: "#9aa7bf",
            letterSpacing: 1.4,
            margin: "8px 0 34px",
          }}
        >
          STORE MANAGEMENT
        </p>

        <nav>
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => selectTab(item.name)}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "13px 14px",
                margin: "4px 0",
                border: 0,
                borderRadius: 9,
                color:
                  tab === item.name
                    ? "#fff"
                    : "#aeb9cc",
                background:
                  tab === item.name
                    ? "#34476c"
                    : "transparent",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {item.icon}　{item.name}
            </button>
          ))}
        </nav>

        <div
          style={{
            position: "sticky",
            top: "80vh",
            fontSize: 11,
            color: "#9aa7bf",
            marginTop: 45,
          }}
        >
          CommerceOS · Demo admin
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <div className="main-content" style={{ minWidth: 0 }}>

        {/* HEADER */}

        <header
          className="top"
          style={{ position: "static" }}
        >
          <button
            className="mobile-menu-button"
            onClick={() =>
              setMobileMenuOpen(!mobileMenuOpen)
            }
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>

          <div className="header-title">
            <b>{tab}</b>

            <div
              className="muted"
              style={{ fontSize: 11, marginTop: 4 }}
            >
              Store / {tab}
            </div>
          </div>

          <a className="back" href="/">
            ← Portfolio
          </a>
        </header>

        {/* PAGE CONTENT */}

        <main
          className="wrap"
          style={{ paddingTop: 30, minWidth: 0 }}
        >

          {/* OVERVIEW */}

          {tab === "Overview" && (
            <>
              <div className="section-head">
                <div>
                  <div className="eyebrow">
                    STORE PERFORMANCE
                  </div>

                  <h2>Good morning, Admin</h2>
                </div>

                <span className="pill">
                  Last 30 days
                </span>
              </div>

              {/* STATISTICS */}

              <div className="stats">
                {[
                  [
                    "Total revenue",
                    "$24,890",
                    "↑ 12.8% vs last month",
                  ],
                  [
                    "Total orders",
                    "1,284",
                    "↑ 8.2% vs last month",
                  ],
                  [
                    "Products in stock",
                    products.reduce(
                      (total, product) =>
                        total + product.stock,
                      0
                    ),
                    "Across current inventory",
                  ],
                ].map(([label, value, footer]) => (
                  <article
                    className="card"
                    key={label}
                  >
                    <div className="stat-label">
                      {label}
                    </div>

                    <div className="stat-value">
                      {value}
                    </div>

                    <div className="stat-foot">
                      {footer}
                    </div>
                  </article>
                ))}
              </div>

              {/* RECENT ORDERS */}

              <div
                className="section-head"
                style={{ marginTop: 38 }}
              >
                <h2>Recent orders</h2>

                <button
                  className="btn"
                  onClick={() => setTab("Orders")}
                >
                  View all orders ↗
                </button>
              </div>

              <OrderTable
                orders={orders.slice(0, 4)}
                updateStatus={updateStatus}
              />

              {/* SALES SNAPSHOT */}

              <div
                className="card"
                style={{ marginTop: 20 }}
              >
                <h3>Sales snapshot</h3>

                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    gap: 12,
                    height: 130,
                    marginTop: 20,
                  }}
                >
                  {[
                    42, 66, 53, 82, 61, 94,
                    73, 100, 68, 85, 76, 96,
                  ].map((value, index) => (
                    <div
                      key={index}
                      title={`Week ${index + 1}`}
                      style={{
                        flex: 1,
                        height: `${value}%`,
                        borderRadius: "6px 6px 2px 2px",
                        background:
                          "linear-gradient(180deg, #818cf8, #4f46e5)",
                      }}
                    />
                  ))}
                </div>

                <div
                  className="muted"
                  style={{ fontSize: 11, marginTop: 10 }}
                >
                  Illustrative sample sales chart
                </div>
              </div>
            </>
          )}

          {/* ORDERS */}

          {tab === "Orders" && (
            <>
              <div className="section-head">
                <div>
                  <div className="eyebrow">
                    FULFILLMENT
                  </div>

                  <h2>Orders</h2>
                </div>

                <span className="pill">
                  {visibleOrders.length} results
                </span>
              </div>

              <div className="toolbar">
                <input
                  className="field"
                  placeholder="Search order, customer or product..."
                  value={query}
                  onChange={(event) =>
                    setQuery(event.target.value)
                  }
                />

                <select
                  className="select"
                  value={filter}
                  onChange={(event) =>
                    setFilter(event.target.value)
                  }
                >
                  {[
                    "All",
                    "Paid",
                    "Pending",
                    "Processing",
                  ].map((status) => (
                    <option key={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <OrderTable
                orders={visibleOrders}
                updateStatus={updateStatus}
              />
            </>
          )}

          {/* PRODUCTS */}

          {tab === "Products" && (
            <>
              <div className="section-head">
                <div>
                  <div className="eyebrow">
                    CATALOG
                  </div>

                  <h2>Product inventory</h2>
                </div>

                <button
                  className="btn"
                  onClick={() => setModal(true)}
                >
                  + Add product
                </button>
              </div>

              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Stock</th>
                      <th>Price</th>
                      <th>Inventory status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.map((product) => (
                      <tr key={product.sku}>
                        <td>
                          <b>{product.name}</b>
                        </td>

                        <td>{product.sku}</td>
                        <td>{product.stock}</td>

                        <td>
                          {product.price
                            ? `$${product.price.toFixed(2)}`
                            : "—"}
                        </td>

                        <td>
                          <span
                            className={
                              "status " +
                              (product.stock < 10
                                ? "pending"
                                : "")
                            }
                          >
                            {product.stock < 10
                              ? "Low stock"
                              : "In stock"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* CUSTOMERS */}

          {tab === "Customers" && (
            <>
              <div className="eyebrow">
                RELATIONSHIPS
              </div>

              <h2>Customers</h2>

              <div className="card">
                <h3>Customer overview</h3>

                <p>
                  Sample customer records and activity
                  summary can be connected to a real
                  store database.
                </p>

                <div className="stat-value">
                  842
                </div>

                <span className="muted">
                  Total sample customers
                </span>
              </div>
            </>
          )}

          {/* ANALYTICS */}

          {tab === "Analytics" && (
            <>
              <div className="eyebrow">
                INSIGHTS
              </div>

              <h2>Analytics</h2>

              <div className="stats">
                {[
                  ["Conversion rate", "3.8%"],
                  ["Average order value", "$19.39"],
                  ["Returning customers", "28%"],
                ].map(([label, value]) => (
                  <div
                    className="card"
                    key={label}
                  >
                    <div className="stat-label">
                      {label}
                    </div>

                    <div className="stat-value">
                      {value}
                    </div>
                  </div>
                ))}
              </div>

              <p className="muted">
                Illustrative metrics for this frontend
                demonstration.
              </p>
            </>
          )}

          {/* SETTINGS */}

          {tab === "Settings" && (
            <>
              <div className="eyebrow">
                PREFERENCES
              </div>

              <h2>Settings</h2>

              <div className="card">
                <h3>Store profile</h3>

                <p>Store name: SomTechStore</p>
                <p>Dashboard mode: Demo data</p>
                <p>Backend connection: Not configured</p>
              </div>
            </>
          )}

          {/* FOOTER NOTE */}

          <p
            className="muted"
            style={{
              fontSize: 11,
              marginTop: 25,
            }}
          >
            This dashboard runs in your browser with
            sample data. Changes are temporary and
            reset when the page reloads.
          </p>
        </main>
      </div>

      {/* ADD PRODUCT MODAL */}

      {modal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#10182888",
            display: "grid",
            placeItems: "center",
            zIndex: 1100,
            padding: 20,
          }}
        >
          <div
            className="card"
            style={{ width: "min(420px, 100%)" }}
          >
            <h2 style={{ fontFamily: "Manrope" }}>
              Add product
            </h2>

            <label className="muted">
              Product name
            </label>

            <input
              className="field"
              style={{
                width: "100%",
                margin: "8px 0 15px",
              }}
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="Enter product name"
            />

            <label className="muted">
              Stock quantity
            </label>

            <input
              className="field"
              style={{
                width: "100%",
                margin: "8px 0 18px",
              }}
              type="number"
              min="0"
              value={stock}
              onChange={(event) =>
                setStock(event.target.value)
              }
            />

            <div
              style={{
                display: "flex",
                justifyContent: "end",
                gap: 10,
              }}
            >
              <button
                className="btn secondary"
                onClick={() => setModal(false)}
              >
                Cancel
              </button>

              <button
                className="btn"
                onClick={addProduct}
              >
                Save product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// REUSABLE ORDER TABLE COMPONENT
// ==========================================

function OrderTable({ orders, updateStatus }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>
                <b>{order.id}</b>
              </td>

              <td>{order.customer}</td>
              <td>{order.product}</td>
              <td>{order.date}</td>

              <td>
                <b>${order.amount.toFixed(2)}</b>
              </td>

              <td>
                <select
                  className="select"
                  value={order.status}
                  onChange={(event) =>
                    updateStatus(
                      order.id,
                      event.target.value
                    )
                  }
                >
                  {[
                    "Paid",
                    "Pending",
                    "Processing",
                  ].map((status) => (
                    <option key={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {orders.length === 0 && (
        <div className="empty">
          No orders match your search.
        </div>
      )}
    </div>
  );
}
