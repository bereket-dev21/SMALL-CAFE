
import {
  Coffee,
  ShoppingCart,
  Package,
  Receipt,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Plus,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const stats = [
  { title: "Total Revenue", value: "ETB 24,580", change: "+12.8%", icon: Wallet, positive: true },
  { title: "Total Orders", value: "1,284", change: "+8.2%", icon: ShoppingCart, positive: true },
  { title: "Total Products", value: "48", change: "+4.5%", icon: Package, positive: true },
  { title: "Total Expenses", value: "ETB 8,240", change: "-2.4%", icon: Receipt, positive: false },
];

const orders = [
  { id: "#ORD-1024", customer: "Abebe Kebede", item: "Macchiato", amount: "ETB 120", status: "Completed" },
  { id: "#ORD-1023", customer: "Hana Alemu", item: "Cappuccino", amount: "ETB 150", status: "Completed" },
  { id: "#ORD-1022", customer: "Dawit Tesfaye", item: "Espresso", amount: "ETB 80", status: "Pending" },
  { id: "#ORD-1021", customer: "Mimi Tadesse", item: "Latte", amount: "ETB 140", status: "Completed" },
];

function Dashboard() {
  const navigate = useNavigate();

  return (
    <section className="page-content">
      <div className="welcome-row">
        <div>
          <p className="eyebrow">WORKNESH CAFE / OVERVIEW</p>
          <h1>Good afternoon, Admin <span>✦</span></h1>
          <p className="welcome-subtitle">
            Welcome to WORKNESH CAFE. Here's what's happening today.
          </p>
        </div>

        <button className="primary-button" onClick={() => navigate("/pos")}>
          <Plus size={18} />
          Create New Order
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <div className="stat-icon"><Icon size={21} /></div>
                <button className="more-button"><MoreHorizontal size={20} /></button>
              </div>

              <p className="stat-title">{stat.title}</p>
              <h2>{stat.value}</h2>

              <div className={`stat-change ${stat.positive ? "positive" : "negative"}`}>
                {stat.positive
                  ? <ArrowUpRight size={16} />
                  : <ArrowDownRight size={16} />}
                {stat.change}
                <span> vs last month</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <section className="panel sales-panel">
          <div className="panel-heading">
            <div>
              <h3>Sales Overview</h3>
              <p>Your cafe's revenue performance</p>
            </div>
            <button className="filter-button">This Week</button>
          </div>

          <div className="chart-summary">
            <h2>ETB 18,420 <span>+14.6%</span></h2>
            <p>Total revenue this week</p>
          </div>

          <div className="chart">
            <div className="chart-labels">
              <span>5k</span>
              <span>4k</span>
              <span>3k</span>
              <span>2k</span>
              <span>1k</span>
            </div>

            <svg viewBox="0 0 700 210" preserveAspectRatio="none">
              <defs>
                <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e50914" stopOpacity=".25" />
                  <stop offset="100%" stopColor="#e50914" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[30, 70, 110, 150, 190].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="700"
                  y2={y}
                  stroke="#382023"
                  strokeDasharray="5 6"
                />
              ))}

              <path
                d="M0 155 C50 145 65 110 110 125 S180 150 220 95 S290 120 330 80 S400 110 440 65 S510 100 550 50 S630 75 700 25 L700 210 L0 210 Z"
                fill="url(#salesFill)"
              />

              <path
                d="M0 155 C50 145 65 110 110 125 S180 150 220 95 S290 120 330 80 S400 110 440 65 S510 100 550 50 S630 75 700 25"
                fill="none"
                stroke="#e50914"
                strokeWidth="3"
              />
            </svg>
          </div>

          <div className="chart-days">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </section>

        <section className="panel category-panel">
          <div className="panel-heading">
            <div>
              <h3>Top Categories</h3>
              <p>Best selling categories</p>
            </div>
            <MoreHorizontal size={21} />
          </div>

          <div className="category-list">
            <div className="category-item">
              <div className="category-color coffee-color"><Coffee size={18} /></div>
              <div className="category-info">
                <strong>Coffee</strong>
                <span>245 orders</span>
              </div>
              <strong>48%</strong>
            </div>

            <div className="category-item">
              <div className="category-color tea-color">♨</div>
              <div className="category-info">
                <strong>Tea</strong>
                <span>128 orders</span>
              </div>
              <strong>26%</strong>
            </div>

            <div className="category-item">
              <div className="category-color food-color">✦</div>
              <div className="category-info">
                <strong>Food</strong>
                <span>96 orders</span>
              </div>
              <strong>18%</strong>
            </div>

            <div className="category-item">
              <div className="category-color other-color">+</div>
              <div className="category-info">
                <strong>Others</strong>
                <span>42 orders</span>
              </div>
              <strong>8%</strong>
            </div>
          </div>
        </section>
      </div>

      <section className="panel orders-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Orders</h3>
            <p>Latest transactions from your cafe</p>
          </div>

          <button className="view-all" onClick={() => navigate("/pos")}>
            View All <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ORDER ID</th>
                <th>CUSTOMER</th>
                <th>ITEM</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.item}</td>
                  <td className="amount">{order.amount}</td>
                  <td>
                    <span className={`status ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>© 2026 WORKNESH CAFE Management System</span>
        <span>Crafted with care <span className="heart">♥</span></span>
      </footer>

      <p className="demo-notice">
        Sample dashboard data for demonstration only. Not connected to real sales yet.
      </p>
    </section>
  );
}

export default Dashboard;
