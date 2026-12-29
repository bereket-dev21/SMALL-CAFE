
import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Coffee,
  ShoppingBag,
  UserRound,
  LogOut,
  Menu as MenuIcon,
  X,
  Bell,
  Search,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Wallet,
  Utensils,
  ChevronRight,
  Phone,
  Mail,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

import CustomerMenu from "./CustomerMenu";
import CustomerOrders from "./CustomerOrders";
import "./CustomerDashboard.css";

function CustomerDashboard() {
  const [customer, setCustomer] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cafeCustomer")) || {
        name: "",
        phone: "",
      };
    } catch {
      return { name: "", phone: "" };
    }
  });

  const [started, setStarted] = useState(
    () => Boolean(localStorage.getItem("cafeCustomer"))
  );

  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [orders, setOrders] = useState([]);

  const [form, setForm] = useState(customer);

  useEffect(() => {
    const loadOrders = () => {
      try {
        const allOrders = JSON.parse(
          localStorage.getItem("cafeOrders") || "[]"
        );

        const customerOrders = allOrders.filter(
          (order) => order.phone === customer.phone
        );

        setOrders(customerOrders.reverse());
      } catch {
        setOrders([]);
      }
    };

    loadOrders();
    const interval = setInterval(loadOrders, 3000);

    return () => clearInterval(interval);
  }, [customer.phone]);

  const stats = useMemo(() => {
    const completed = orders.filter(
      (order) => order.status === "Completed"
    ).length;

    const pending = orders.filter(
      (order) =>
        order.status === "Pending" ||
        order.status === "Preparing" ||
        order.status === "Ready"
    ).length;

    const spent = orders.reduce(
      (sum, order) => sum + Number(order.total || 0),
      0
    );

    return {
      total: orders.length,
      completed,
      pending,
      spent,
    };
  }, [orders]);

  const handleStart = (e) => {
    e.preventDefault();

    const name = form.name.trim();
    const phone = form.phone.trim();

    if (!name || !phone) {
      alert("Please enter your name and phone number.");
      return;
    }

    if (!/^\+?[0-9]{9,15}$/.test(phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    const customerData = { name, phone };

    localStorage.setItem(
      "cafeCustomer",
      JSON.stringify(customerData)
    );

    setCustomer(customerData);
    setStarted(true);
  };

  const logout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;

    localStorage.removeItem("cafeCustomer");
    setCustomer({ name: "", phone: "" });
    setForm({ name: "", phone: "" });
    setStarted(false);
    setActivePage("Dashboard");
  };

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Explore Menu", icon: Coffee },
    { name: "My Orders", icon: ShoppingBag },
    { name: "My Profile", icon: UserRound },
  ];

  const changePage = (page) => {
    setActivePage(page);
    setMobileOpen(false);
  };

  if (!started) {
    return (
      <div className="customer-login-page">
        <nav className="customer-login-nav">
          <div className="customer-dashboard-brand">
            <div className="customer-dashboard-logo">
              <Coffee size={24} />
            </div>
            <div>
              <h2>WORKNESH</h2>
              <span>CAFE EXPERIENCE</span>
            </div>
          </div>

          <a href="/admin-login" className="customer-admin-link">
            Admin Login
          </a>
        </nav>

        <main className="customer-login-content">
          <section className="customer-login-intro">
            <span className="customer-dashboard-tag">
              <Utensils size={15} />
              WELCOME TO NOVA CAFE
            </span>

            <h1>
              Delicious moments,
              <br />
              <span>made just for you.</span>
            </h1>

            <p>
              Discover fresh coffee, delicious meals and your
              favorite drinks. Order easily and follow every order
              from your personal dashboard.
            </p>

            <div className="customer-login-benefits">
              <div><Coffee size={19} /> Fresh Coffee</div>
              <div><ShoppingBag size={19} /> Easy Ordering</div>
              <div><ShieldCheck size={19} /> Order Tracking</div>
            </div>
          </section>

          <form className="customer-login-card" onSubmit={handleStart}>
            <div className="customer-login-icon">
              <Coffee size={27} />
            </div>

            <span className="customer-dashboard-tag">CUSTOMER PORTAL</span>
            <h2>Welcome Back</h2>
            <p>Enter your details to access your customer dashboard.</p>

            <label>Your Full Name</label>
            <div className="customer-dashboard-input">
              <UserRound size={18} />
              <input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Enter your full name"
                required
              />
            </div>

            <label>Phone Number</label>
            <div className="customer-dashboard-input">
              <Phone size={18} />
              <input
                type="tel"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                placeholder="09XXXXXXXX"
                required
              />
            </div>

            <button type="submit" className="customer-login-submit">
              Access Dashboard <ChevronRight size={19} />
            </button>

            <div className="customer-login-secure">
              <ShieldCheck size={15} />
              Your information is used for your orders only.
            </div>
          </form>
        </main>
      </div>
    );
  }

  return (
    <div className="customer-dashboard-layout">
      {mobileOpen && (
        <button
          className="customer-sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <aside className={`customer-sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="customer-sidebar-brand">
          <div className="customer-dashboard-logo">
            <Coffee size={24} />
          </div>
          <div>
            <h2>WORKNESH</h2>
            <span>CAFE EXPERIENCE</span>
          </div>

          <button
            className="customer-mobile-close"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="customer-sidebar-label">CUSTOMER MENU</div>

        <nav className="customer-sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={
                  activePage === item.name ? "active" : ""
                }
                onClick={() => changePage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {activePage === item.name && (
                  <ChevronRight size={17} />
                )}
              </button>
            );
          })}
        </nav>

        <div className="customer-sidebar-promo">
          <div className="customer-promo-icon">
            <Coffee size={24} />
          </div>
          <h3>Good food, good mood!</h3>
          <p>Enjoy your favorite taste at Nova Cafe.</p>
          <button onClick={() => changePage("Explore Menu")}>
            Explore Menu <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="customer-sidebar-profile">
          <div className="customer-avatar">
            {customer.name?.charAt(0)?.toUpperCase() || "C"}
          </div>
          <div className="customer-sidebar-user">
            <strong>{customer.name}</strong>
            <span>Customer Account</span>
          </div>
          <button onClick={logout} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      <main className="customer-dashboard-main">
        <header className="customer-topbar">
          <div className="customer-topbar-left">
            <button
              className="customer-mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <MenuIcon size={22} />
            </button>

            <div>
              <span className="customer-breadcrumb">
                Customer Portal / {activePage}
              </span>
              <h2>{activePage}</h2>
            </div>
          </div>

          <div className="customer-topbar-actions">
            <div className="customer-topbar-status">
              <span />
              CAFE OPEN
            </div>
            <button
              className="customer-notification"
              onClick={() => changePage("My Orders")}
              title="View orders"
            >
              <Bell size={19} />
              {stats.pending > 0 && <i />}
            </button>
            <div className="customer-topbar-avatar">
              {customer.name?.charAt(0)?.toUpperCase() || "C"}
            </div>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <div className="customer-dashboard-content">
            <section className="customer-dashboard-welcome">
              <div>
                <span>YOUR PERSONAL CAFE SPACE</span>
                <h1>
                  Hello, {customer.name.split(" ")[0]}!
                  <br />
                  <span>What are you craving today?</span>
                </h1>
                <p>
                  Welcome to your Nova Cafe dashboard.
                  Discover something delicious today.
                </p>
                <button
                  onClick={() => changePage("Explore Menu")}
                >
                  Explore Our Menu <ArrowUpRight size={18} />
                </button>
              </div>

              <div className="customer-welcome-art">
                <Coffee size={115} strokeWidth={1.1} />
                <span>NOVA CAFE</span>
              </div>
            </section>

            <div className="customer-stats-grid">
              <article className="customer-stat-card">
                <div className="customer-stat-icon red">
                  <ShoppingBag size={21} />
                </div>
                <span>Total Orders</span>
                <h2>{stats.total}</h2>
                <small>All your orders</small>
              </article>

              <article className="customer-stat-card">
                <div className="customer-stat-icon orange">
                  <Clock size={21} />
                </div>
                <span>Active Orders</span>
                <h2>{stats.pending}</h2>
                <small>Currently in progress</small>
              </article>

              <article className="customer-stat-card">
                <div className="customer-stat-icon green">
                  <CheckCircle2 size={21} />
                </div>
                <span>Completed Orders</span>
                <h2>{stats.completed}</h2>
                <small>Successfully completed</small>
              </article>

              <article className="customer-stat-card">
                <div className="customer-stat-icon gold">
                  <Wallet size={21} />
                </div>
                <span>Total Spent</span>
                <h2>ETB {stats.spent.toLocaleString()}</h2>
                <small>Based on recorded orders</small>
              </article>
            </div>

            <div className="customer-dashboard-sections">
              <section className="customer-recent-orders">
                <div className="customer-section-title">
                  <div>
                    <span>YOUR ACTIVITY</span>
                    <h2>Recent Orders</h2>
                  </div>
                  <button onClick={() => changePage("My Orders")}>
                    View All <ArrowUpRight size={16} />
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="customer-dashboard-empty">
                    <ShoppingBag size={36} />
                    <h3>No orders yet</h3>
                    <p>Your recent orders will appear here.</p>
                    <button onClick={() => changePage("Explore Menu")}>
                      Order Now
                    </button>
                  </div>
                ) : (
                  <div className="customer-recent-list">
                    {orders.slice(0, 4).map((order) => (
                      <div className="customer-recent-row" key={order.id}>
                        <div className="customer-recent-icon">
                          <Coffee size={20} />
                        </div>
                        <div className="customer-recent-info">
                          <strong>{order.id}</strong>
                          <span>
                            {order.items?.length || 0} products ·{" "}
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="customer-recent-total">
                          <strong>
                            ETB {Number(order.total || 0).toLocaleString()}
                          </strong>
                          <span className={`customer-order-status ${order.status?.toLowerCase()}`}>
                            {order.status || "Pending"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="customer-quick-actions">
                <div className="customer-section-title">
                  <div>
                    <span>QUICK ACCESS</span>
                    <h2>Quick Actions</h2>
                  </div>
                </div>

                <button onClick={() => changePage("Explore Menu")}>
                  <div className="quick-action-icon red">
                    <Coffee size={21} />
                  </div>
                  <span>
                    <strong>Browse Menu</strong>
                    <small>Find your favorite food</small>
                  </span>
                  <ChevronRight size={18} />
                </button>

                <button onClick={() => changePage("My Orders")}>
                  <div className="quick-action-icon orange">
                    <ShoppingBag size={21} />
                  </div>
                  <span>
                    <strong>Track Orders</strong>
                    <small>Check order progress</small>
                  </span>
                  <ChevronRight size={18} />
                </button>

                <button onClick={() => changePage("My Profile")}>
                  <div className="quick-action-icon green">
                    <UserRound size={21} />
                  </div>
                  <span>
                    <strong>My Profile</strong>
                    <small>Manage your information</small>
                  </span>
                  <ChevronRight size={18} />
                </button>
              </section>
            </div>

            <footer className="customer-dashboard-footer">
              © 2026 NOVA CAFE · CUSTOMER PORTAL
            </footer>
          </div>
        )}

        {activePage === "Explore Menu" && (
          <div className="customer-dashboard-subpage">
            <CustomerMenu />
          </div>
        )}

        {activePage === "My Orders" && (
          <div className="customer-dashboard-subpage">
            <CustomerOrders />
          </div>
        )}

        {activePage === "My Profile" && (
          <div className="customer-dashboard-content">
            <section className="customer-profile-heading">
              <span>ACCOUNT SETTINGS</span>
              <h1>My Profile</h1>
              <p>Manage your personal information.</p>
            </section>

            <section className="customer-profile-card">
              <div className="customer-profile-cover" />
              <div className="customer-profile-body">
                <div className="customer-profile-avatar">
                  {customer.name?.charAt(0)?.toUpperCase() || "C"}
                </div>

                <h2>{customer.name}</h2>
                <span>NOVA CAFE CUSTOMER</span>

                <div className="customer-profile-details">
                  <div>
                    <UserRound size={20} />
                    <span>
                      <small>Full Name</small>
                      <strong>{customer.name}</strong>
                    </span>
                  </div>

                  <div>
                    <Phone size={20} />
                    <span>
                      <small>Phone Number</small>
                      <strong>{customer.phone}</strong>
                    </span>
                  </div>

                  <div>
                    <ShoppingBag size={20} />
                    <span>
                      <small>Total Orders</small>
                      <strong>{stats.total}</strong>
                    </span>
                  </div>

                  <div>
                    <Wallet size={20} />
                    <span>
                      <small>Total Spending</small>
                      <strong>ETB {stats.spent.toLocaleString()}</strong>
                    </span>
                  </div>
                </div>

                <div className="customer-profile-note">
                  <ShieldCheck size={18} />
                  Your account information is stored on this device.
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default CustomerDashboard;
