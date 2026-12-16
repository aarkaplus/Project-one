
import { useState } from "react";
import "./styles.css";

const initialProducts = [
  { id: 1, name: "Cappuccino", category: "Coffee", price: 4.50, stock: 24, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200" },
  { id: 2, name: "Iced Latte", category: "Coffee", price: 5.00, stock: 18, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200" },
  { id: 3, name: "Croissant", category: "Bakery", price: 3.50, stock: 12, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200" },
  { id: 4, name: "Chocolate Cake", category: "Dessert", price: 6.00, stock: 9, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200" },
  { id: 5, name: "Americano", category: "Coffee", price: 3.00, stock: 30, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200" },
];

const initialOrders = [
  { id: "#KS-1024", customer: "Ahmed Hassan", product: "Cappuccino, Croissant", date: "Dec 16, 2026", amount: 8, status: "Completed", payment: "Paid" },
  { id: "#KS-1023", customer: "Mohamed Ali", product: "Iced Latte", date: "Dec 16, 2026", amount: 5, status: "Pending", payment: "Unpaid" },
  { id: "#KS-1022", customer: "Amina Omar", product: "Chocolate Cake", date: "Dec 15, 2026", amount: 6, status: "Processing", payment: "Paid" },
  { id: "#KS-1021", customer: "Abdi Noor", product: "Americano", date: "Dec 15, 2026", amount: 3, status: "Completed", payment: "Paid" },
  { id: "#KS-1020", customer: "Fatima Said", product: "Cappuccino, Iced Latte", date: "Dec 14, 2026", amount: 9.5, status: "Cancelled", payment: "Refunded" },
];

const customers = [
  { name: "Ahmed Hassan", email: "ahmed@email.com", orders: 12, spent: 86, joined: "Dec 02, 2026" },
  { name: "Mohamed Ali", email: "mohamed@email.com", orders: 8, spent: 64, joined: "Dec 04, 2026" },
  { name: "Amina Omar", email: "amina@email.com", orders: 15, spent: 125, joined: "Dec 06, 2026" },
  { name: "Abdi Noor", email: "abdi@email.com", orders: 5, spent: 32, joined: "Dec 08, 2026" },
  { name: "Fatima Said", email: "fatima@email.com", orders: 9, spent: 78, joined: "Dec 10, 2026" },
];

const navItems = [
  { id: "Dashboard", icon: "grid" },
  { id: "Orders", icon: "shopping" },
  { id: "Menu", icon: "coffee" },
  { id: "Customers", icon: "users" },
  { id: "Analytics", icon: "chart" },
  { id: "Settings", icon: "settings" },
];

function Icon({ name, size = 19 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    shopping: <><path d="M3 3h2l2.5 12h11l3-9H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
    coffee: <><path d="M4 8h14v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M18 10h2a2 2 0 1 1 0 4h-2M8 3v2m4-2v2m4-2v2"/></>,
    users: <><circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8m3 3a5 5 0 0 1 3 5v1"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 6-7"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-3l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.5-2.6L7 15a8 8 0 0 1 0-2l-1.5-1.1L7 9.3l1.7.6a8 8 0 0 1 1.7-1l.3-1.8h3l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.5 2.6L19.5 13a8 8 0 0 1-.1 2z"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    arrow: <><path d="M5 12h14m-7-7 7 7-7 7"/></>,
    plus: <path d="M12 5v14m-7-7h14"/>,
    edit: <><path d="m15 5 4 4M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15z"/></>,
    trash: <><path d="M3 6h18m-2 0-1 15H6L5 6m4 0V4h6v2m-5 4v7m4-7v7"/></>,
    close: <path d="m18 6-12 12M6 6l12 12"/>,
    menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
    download: <><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 17v4h16v-4"/></>,
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round">
      {paths[name] || paths.grid}
    </svg>
  );
}

function Status({ children }) {
  return <span className={`status ${children.toLowerCase()}`}>{children}</span>;
}

function App() {
  const [active, setActive] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", category: "Coffee", price: "", stock: "", image: "" });
  const [store, setStore] = useState({
    name: "Kafei Spot",
    email: "hello@kafeispot.com",
    phone: "+252 61 0000000",
    currency: "USD",
  });
  const [saved, setSaved] = useState(false);

  const revenue = orders.filter(o => o.status === "Completed").reduce((sum, o) => sum + o.amount, 0);

  const openAdd = () => {
    setEditing(null);
    setForm({ name: "", category: "Coffee", price: "", stock: "", image: "" });
    setModal(true);
  };

  const openEdit = (product) => {
    setEditing(product.id);
    setForm({ ...product });
    setModal(true);
  };

  const saveProduct = (e) => {
    e.preventDefault();
    const item = {
      ...form,
      id: editing || Date.now(),
      price: Number(form.price),
      stock: Number(form.stock),
      image: form.image || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200",
    };

    if (editing) {
      setProducts(products.map(p => p.id === editing ? item : p));
    } else {
      setProducts([item, ...products]);
    }
    setModal(false);
  };

  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const updateOrder = (id, status) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredOrders = orders.filter(o =>
    `${o.id} ${o.customer} ${o.product}`.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCustomers = customers.filter(c =>
    `${c.name} ${c.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const exportOrders = () => {
    const csv = [
      "Order,Customer,Product,Date,Amount,Status,Payment",
      ...orders.map(o => `${o.id},${o.customer},${o.product},${o.date},${o.amount},${o.status},${o.payment}`)
    ].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "kafei-spot-orders.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="app-shell">

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-logo">K</div>
          <div>
            <h2>Kafei<span>Spot.</span></h2>
            <small>ADMIN PANEL</small>
          </div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}>
            <Icon name="close" />
          </button>
        </div>

        <p className="nav-label">MENU</p>

        <nav className="navigation">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${active === item.id ? "active" : ""}`}
              onClick={() => {
                setActive(item.id);
                setSearch("");
                setSidebarOpen(false);
              }}
            >
              <Icon name={item.icon} />
              <span>{item.id}</span>
              {item.id === "Orders" && <small className="nav-count">5</small>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="growth-card">
            <div className="growth-icon">✦</div>
            <h4>Grow your business</h4>
            <p>Track your coffee shop performance and make better decisions.</p>
            <button onClick={() => setActive("Analytics")}>View analytics <Icon name="arrow" size={14}/></button>
          </div>
          <div className="sidebar-profile">
            <div className="avatar">KS</div>
            <div><strong>Admin</strong><small>Administrator</small></div>
            <span className="online-dot"/>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="hamburger" onClick={() => setSidebarOpen(true)}>
            <Icon name="menu" size={24}/>
          </button>

          <div className="breadcrumb">
            <span>Pages</span><b>/</b><strong>{active}</strong>
          </div>

          <div className="topbar-right">
            <button className="icon-button" aria-label="Notifications">
              <Icon name="bell"/>
              <i/>
            </button>
            <div className="admin-info">
              <div className="avatar">KS</div>
              <div><strong>Admin</strong><small>Administrator</small></div>
            </div>
          </div>
        </header>

        <div className="page-content">

          {active === "Dashboard" && (
            <>
              <div className="page-heading">
                <div><span className="eyebrow">OVERVIEW</span><h1>Dashboard</h1>
                  <p>Welcome back! Here's what's happening at your coffee shop.</p></div>
                <button className="primary-button" onClick={() => setActive("Orders")}>View orders <Icon name="arrow" size={16}/></button>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-top"><span>Total Revenue</span><div className="stat-icon gold"><Icon name="chart"/></div></div>
                  <h2>${revenue.toFixed(2)}</h2><p><span className="positive">+12.8%</span> vs last month</p>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>Total Orders</span><div className="stat-icon blue"><Icon name="shopping"/></div></div>
                  <h2>{orders.length}</h2><p><span className="positive">+8.2%</span> vs last month</p>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>Customers</span><div className="stat-icon purple"><Icon name="users"/></div></div>
                  <h2>{customers.length}</h2><p><span className="positive">+5.4%</span> vs last month</p>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>Menu Products</span><div className="stat-icon green"><Icon name="coffee"/></div></div>
                  <h2>{products.length}</h2><p>Active products</p>
                </div>
              </div>

              <div className="dashboard-grid">
                <section className="panel sales-panel">
                  <div className="panel-heading"><div><h3>Sales Overview</h3><p>Your revenue performance</p></div><span className="period">Last 7 days</span></div>
                  <div className="chart-summary"><h2>${revenue.toFixed(2)}</h2><span className="positive">+12.8%</span></div>
                  <div className="bar-chart">
                    {[42, 65, 48, 82, 58, 92, 72].map((height, i) => (
                      <div className="bar-column" key={i}>
                        <div className="bar-track"><div className="bar-fill" style={{ height: `${height}%` }}/></div>
                        <small>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</small>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="panel popular-panel">
                  <div className="panel-heading"><div><h3>Popular Products</h3><p>Best sellers this week</p></div></div>
                  {products.slice(0, 4).map((p, i) => (
                    <div className="popular-item" key={p.id}>
                      <img src={p.image} alt={p.name}/>
                      <div><strong>{p.name}</strong><small>{p.category}</small></div>
                      <b>#{i + 1}</b>
                    </div>
                  ))}
                </section>
              </div>

              <section className="panel table-panel">
                <div className="panel-heading"><div><h3>Recent Orders</h3><p>Latest customer transactions</p></div><button className="text-button" onClick={() => setActive("Orders")}>View all <Icon name="arrow" size={15}/></button></div>
                <OrdersTable orders={orders.slice(0, 4)} updateOrder={updateOrder}/>
              </section>
            </>
          )}

          {active === "Orders" && (
            <>
              <div className="page-heading">
                <div><span className="eyebrow">MANAGEMENT</span><h1>Orders</h1><p>Manage and track all customer orders.</p></div>
                <button className="secondary-button" onClick={exportOrders}><Icon name="download"/> Export CSV</button>
              </div>
              <div className="stats-grid compact-stats">
                <div className="stat-card"><span>Total Orders</span><h2>{orders.length}</h2><small>All orders</small></div>
                <div className="stat-card"><span>Completed</span><h2>{orders.filter(o => o.status === "Completed").length}</h2><small>Successfully delivered</small></div>
                <div className="stat-card"><span>Pending</span><h2>{orders.filter(o => o.status === "Pending").length}</h2><small>Awaiting processing</small></div>
                <div className="stat-card"><span>Revenue</span><h2>${revenue.toFixed(2)}</h2><small>Completed orders</small></div>
              </div>
              <section className="panel table-panel">
                <div className="panel-heading"><div><h3>All Orders</h3><p>Order history and status</p></div><SearchBox value={search} onChange={setSearch}/></div>
                <OrdersTable orders={filteredOrders} updateOrder={updateOrder}/>
              </section>
            </>
          )}

          {active === "Menu" && (
            <>
              <div className="page-heading">
                <div><span className="eyebrow">PRODUCT MANAGEMENT</span><h1>Menu Management</h1><p>Manage your coffee shop products and prices.</p></div>
                <button className="primary-button" onClick={openAdd}><Icon name="plus"/> Add Product</button>
              </div>
              <section className="panel table-panel">
                <div className="panel-heading"><div><h3>All Products</h3><p>{products.length} products in your menu</p></div><SearchBox value={search} onChange={setSearch}/></div>
                <div className="table-wrap">
                  <table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>ACTIONS</th></tr></thead>
                    <tbody>
                      {filteredProducts.map(p => (
                        <tr key={p.id}>
                          <td><div className="product-cell"><img src={p.image} alt={p.name}/><strong>{p.name}</strong></div></td>
                          <td>{p.category}</td><td className="price">${p.price.toFixed(2)}</td><td>{p.stock} units</td>
                          <td><div className="action-buttons"><button onClick={() => openEdit(p)} aria-label="Edit"><Icon name="edit"/></button><button className="delete-action" onClick={() => deleteProduct(p.id)} aria-label="Delete"><Icon name="trash"/></button></div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredProducts.length === 0 && <p className="empty-state">No products found.</p>}
                </div>
              </section>
            </>
          )}

          {active === "Customers" && (
            <>
              <div className="page-heading"><div><span className="eyebrow">CUSTOMER MANAGEMENT</span><h1>Customers</h1><p>Get to know your customers and their activity.</p></div></div>
              <div className="stats-grid compact-stats">
                <div className="stat-card"><span>Total Customers</span><h2>{customers.length}</h2><small>Registered customers</small></div>
                <div className="stat-card"><span>Orders Placed</span><h2>{customers.reduce((s,c) => s+c.orders,0)}</h2><small>Combined orders</small></div>
                <div className="stat-card"><span>Total Spending</span><h2>${customers.reduce((s,c) => s+c.spent,0)}</h2><small>Customer lifetime value</small></div>
              </div>
              <section className="panel table-panel">
                <div className="panel-heading"><div><h3>Customer Directory</h3><p>All registered customers</p></div><SearchBox value={search} onChange={setSearch}/></div>
                <div className="table-wrap"><table><thead><tr><th>CUSTOMER</th><th>EMAIL</th><th>ORDERS</th><th>TOTAL SPENT</th><th>JOINED</th></tr></thead>
                  <tbody>{filteredCustomers.map((c,i) => (
                    <tr key={c.email}><td><div className="customer-cell"><div className="customer-avatar">{c.name.split(" ").map(n=>n[0]).join("")}</div><strong>{c.name}</strong></div></td><td>{c.email}</td><td>{c.orders}</td><td className="price">${c.spent.toFixed(2)}</td><td>{c.joined}</td></tr>
                  ))}</tbody>
                </table>{filteredCustomers.length === 0 && <p className="empty-state">No customers found.</p>}</div>
              </section>
            </>
          )}

          {active === "Analytics" && (
            <>
              <div className="page-heading"><div><span className="eyebrow">BUSINESS INSIGHTS</span><h1>Analytics</h1><p>Understand your store performance and growth.</p></div><span className="period">December 2026</span></div>
              <div className="stats-grid">
                <div className="stat-card"><span>Total Revenue</span><h2>${revenue.toFixed(2)}</h2><p className="positive">Completed orders</p></div>
                <div className="stat-card"><span>Average Order</span><h2>${(revenue / Math.max(1, orders.filter(o=>o.status==="Completed").length)).toFixed(2)}</h2><small>Average order value</small></div>
                <div className="stat-card"><span>Orders</span><h2>{orders.length}</h2><small>All recorded orders</small></div>
                <div className="stat-card"><span>Products</span><h2>{products.length}</h2><small>Active menu items</small></div>
              </div>
              <section className="panel analytics-panel">
                <div className="panel-heading"><div><h3>Weekly Sales Performance</h3><p>Illustrative daily sales trend</p></div></div>
                <div className="large-chart">
                  {[35,55,43,70,60,90,75,95,68,82,58,88].map((h,i) => <div className="large-bar-wrap" key={i}><div className="large-bar" style={{height:`${h}%`}}/><small>{["1","2","3","4","5","6","7","8","9","10","11","12"][i]}</small></div>)}
                </div>
              </section>
              <section className="panel table-panel"><div className="panel-heading"><div><h3>Product Inventory</h3><p>Current stock overview</p></div><button className="text-button" onClick={()=>setActive("Menu")}>Manage menu <Icon name="arrow" size={15}/></button></div>
                <div className="table-wrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>STOCK</th><th>PRICE</th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td>{p.name}</td><td>{p.category}</td><td>{p.stock} units</td><td>${p.price.toFixed(2)}</td></tr>)}</tbody></table></div>
              </section>
            </>
          )}

          {active === "Settings" && (
            <>
              <div className="page-heading"><div><span className="eyebrow">CONFIGURATION</span><h1>Settings</h1><p>Manage your store information and preferences.</p></div></div>
              <section className="panel settings-panel">
                <div className="settings-heading"><div className="settings-symbol"><Icon name="settings" size={23}/></div><div><h3>Store Information</h3><p>Update your business details.</p></div></div>
                <form onSubmit={e=>{e.preventDefault();setSaved(true);setTimeout(()=>setSaved(false),2500);}}>
                  <label>Store Name<input value={store.name} onChange={e=>setStore({...store,name:e.target.value})}/></label>
                  <label>Business Email<input type="email" value={store.email} onChange={e=>setStore({...store,email:e.target.value})}/></label>
                  <label>Phone Number<input value={store.phone} onChange={e=>setStore({...store,phone:e.target.value})}/></label>
                  <label>Currency<select value={store.currency} onChange={e=>setStore({...store,currency:e.target.value})}><option value="USD">USD - US Dollar</option><option value="SOS">SOS - Somali Shilling</option><option value="EUR">EUR - Euro</option></select></label>
                  <div className="settings-actions"><button className="primary-button" type="submit">Save Changes</button>{saved && <span className="saved-message">Changes saved successfully.</span>}</div>
                </form>
              </section>
              <section className="panel settings-panel">
                <div className="settings-heading"><div className="settings-symbol"><Icon name="users" size={23}/></div><div><h3>Account Information</h3><p>Your administrator profile.</p></div></div>
                <div className="account-row"><div className="avatar large-avatar">KS</div><div><strong>Admin</strong><p>Administrator</p></div><Status>Active</Status></div>
              </section>
            </>
          )}

        </div>

        <footer className="footer"><span>© 2026 Kafei Spot. All rights reserved.</span><span>Admin Dashboard <b>•</b> Version 1.0</span></footer>
      </main>

      {modal && (
        <div className="modal-backdrop" onClick={()=>setModal(false)}>
          <div className="product-modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-heading"><div><h2>{editing ? "Edit Product" : "Add New Product"}</h2><p>Enter your product details below.</p></div><button onClick={()=>setModal(false)}><Icon name="close"/></button></div>
            <form onSubmit={saveProduct}>
              <label>Product Name<input required placeholder="e.g. Vanilla Latte" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
              <label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Coffee</option><option>Bakery</option><option>Dessert</option><option>Drinks</option><option>Food</option></select></label>
              <div className="form-row"><label>Price ($)<input required min="0" step="0.01" type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label><label>Stock<input required min="0" type="number" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/></label></div>
              <label>Image URL<input placeholder="https://..." value={form.image} onChange={e=>setForm({...form,image:e.target.value})}/></label>
              <div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setModal(false)}>Cancel</button><button className="primary-button" type="submit">{editing ? "Update Product" : "Add Product"}</button></div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

function SearchBox({ value, onChange }) {
  return <div className="search-box"><Icon name="search" size={17}/><input placeholder="Search..." value={value} onChange={e=>onChange(e.target.value)}/></div>;
}

function OrdersTable({ orders, updateOrder }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>ORDER ID</th><th>CUSTOMER</th><th>PRODUCT</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th>PAYMENT</th></tr></thead>
        <tbody>
          {orders.map(o=>(
            <tr key={o.id}>
              <td className="order-id">{o.id}</td><td><strong>{o.customer}</strong></td><td>{o.product}</td><td>{o.date}</td><td className="price">${o.amount.toFixed(2)}</td>
              <td><select className="status-select" value={o.status} onChange={e=>updateOrder(o.id,e.target.value)}><option>Pending</option><option>Processing</option><option>Completed</option><option>Cancelled</option></select></td>
              <td><Status>{o.payment}</Status></td>
            </tr>
          ))}
        </tbody>
      </table>
      {orders.length === 0 && <p className="empty-state">No orders found.</p>}
    </div>
  );
}

export default App;
