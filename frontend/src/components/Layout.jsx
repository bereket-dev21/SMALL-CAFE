
import { useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import { Bell, Search } from "lucide-react";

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
              <Search size={17} />
              <input
                type="text"
                placeholder="Search anything..."
              />
            </div>

            <button className="notification-button" type="button">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>

            <div className="topbar-avatar">A</div>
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
