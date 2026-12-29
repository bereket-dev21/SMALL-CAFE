
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Receipt,
  ChartNoAxesCombined,
  Users,
  Settings,
  ClipboardList,
  LogOut,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { label: "Point of Sale", icon: ShoppingCart, path: "/pos" },
  { label: "Orders", icon: ClipboardList, path: "/orders" },
  { label: "Products", icon: Package, path: "/products" },
  { label: "Inventory", icon: Boxes, path: "/inventory" },
  { label: "Expenses", icon: Receipt, path: "/expenses" },
  { label: "Reports", icon: ChartNoAxesCombined, path: "/reports" },
  { label: "Customers", icon: Users, path: "/customers" },
  { label: "Settings", icon: Settings, path: "/settings" },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("cafeAdminLoggedIn");
    window.location.href = "/admin-login";
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <img src="/favicon.svg" alt="NOVA CAFE Logo" />
        </div>

        <div>
          <h2>
            NOVA<span>.</span>
          </h2>
          <p>CAFE MANAGEMENT</p>
        </div>
      </div>

      <div className="sidebar-label">MAIN MENU</div>

      <nav className="navigation">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;

          return (
            <button
              key={item.path}
              className={`nav-item ${active ? "active" : ""}`}
              onClick={() => navigate(item.path)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="profile">
          <div className="avatar">A</div>

          <div>
            <h4>Admin User</h4>
            <p>Administrator</p>
          </div>
        </div>

        <button
          type="button"
          className="nav-item logout-btn"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
