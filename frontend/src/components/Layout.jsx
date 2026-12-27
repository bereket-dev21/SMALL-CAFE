
import { useLocation } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./Sidebar";
import "./Layout.css";
import {
  Bell,
  Search,
  ShoppingBag,
  Package,
  X,
  CheckCheck,
} from "lucide-react";

const pageNames = {
  "/": "Dashboard",
  "/pos": "Point of Sale",
  "/orders": "Orders",
  "/products": "Products",
  "/inventory": "Inventory",
  "/expenses": "Expenses",
  "/reports": "Reports",
  "/customers": "Customers",
  "/settings": "Settings",
};

function Layout({ children }) {
  const location = useLocation();
  const currentPage = pageNames[location.pathname] || "Dashboard";

  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 1,
      title: "New Order Received",
      message: "A new customer order has arrived.",
      time: "Just now",
      icon: ShoppingBag,
    },
    {
      id: 2,
      title: "Low Stock Alert",
      message: "Some inventory items need restocking.",
      time: "10 minutes ago",
      icon: Package,
    },
  ];

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Pages</span>
            <span>/</span>
            <strong>{currentPage}</strong>
          </div>

          <div className="topbar-right">
            <div className="topbar-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search anything..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button
                  className="clear-search"
                  onClick={() => setSearch("")}
                  type="button"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="notification-wrapper">
              <button
                className="notification-button"
                type="button"
                onClick={() => setShowNotifications(!showNotifications)}
                aria-label="Notifications"
              >
                <Bell size={20} />
                <span className="notification-dot"></span>
              </button>

              {showNotifications && (
                <div className="notification-dropdown">
                  <div className="notification-header">
                    <div>
                      <h3>Notifications</h3>
                      <span>2 new updates</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowNotifications(false)}
                    >
                      <X size={17} />
                    </button>
                  </div>

                  <div className="notification-list">
                    {notifications.map((notification) => {
                      const Icon = notification.icon;

                      return (
                        <div
                          className="notification-item"
                          key={notification.id}
                        >
                          <div className="notification-icon">
                            <Icon size={19} />
                          </div>

                          <div className="notification-content">
                            <strong>{notification.title}</strong>
                            <p>{notification.message}</p>
                            <span>{notification.time}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    className="notification-footer"
                    onClick={() => setShowNotifications(false)}
                    type="button"
                  >
                    <CheckCheck size={16} />
                    Close notifications
                  </button>
                </div>
              )}
            </div>

            <div className="topbar-avatar" title="Administrator">
              A
            </div>
          </div>
        </header>

        <div className="main-page">
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;
