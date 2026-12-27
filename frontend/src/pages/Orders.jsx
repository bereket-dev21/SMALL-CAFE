
import { useEffect, useState } from "react";
import {
  ShoppingBag,
  Search,
  RefreshCw,
  Clock,
  CheckCircle,
  ChefHat,
  PackageCheck,
  Eye,
  X,
  Phone,
  CalendarDays,
  Receipt,
} from "lucide-react";
import "./Orders.css";

const statuses = ["Pending", "Preparing", "Ready", "Completed"];

function Orders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const loadOrders = () => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("cafeOrders") || "[]"
      );
      setOrders(Array.isArray(savedOrders) ? [...savedOrders].reverse() : []);
    } catch (error) {
      console.error("Unable to load orders:", error);
      setOrders([]);
    }
  };

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = (orderId, newStatus) => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("cafeOrders") || "[]"
      );

      const updatedOrders = savedOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      );

      localStorage.setItem("cafeOrders", JSON.stringify(updatedOrders));
      setOrders([...updatedOrders].reverse());

      if (selectedOrder?.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (error) {
      console.error("Status update failed:", error);
      alert("Unable to update order status.");
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id?.toLowerCase().includes(search.toLowerCase()) ||
      order.customerName?.toLowerCase().includes(search.toLowerCase()) ||
      order.phone?.includes(search);

    return matchesSearch && (filter === "All" || order.status === filter);
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case "Preparing": return <ChefHat size={16} />;
      case "Ready": return <PackageCheck size={16} />;
      case "Completed": return <CheckCircle size={16} />;
      default: return <Clock size={16} />;
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";
    return new Date(date).toLocaleString();
  };

  const totalRevenue = orders
    .filter((order) => order.status === "Completed")
    .reduce((sum, order) => sum + Number(order.total || 0), 0);

  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const preparingCount = orders.filter((o) => o.status === "Preparing").length;
  const readyCount = orders.filter((o) => o.status === "Ready").length;

  return (
    <div className="admin-orders-page">
      <div className="orders-page-header">
        <div>
          <span className="orders-eyebrow">ORDER MANAGEMENT</span>
          <h1>Customer Orders</h1>
          <p>Manage and track all customer orders.</p>
        </div>

        <button className="orders-refresh-btn" onClick={loadOrders}>
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="orders-stats-grid">
        <div className="orders-stat-card">
          <div className="orders-stat-icon"><ShoppingBag /></div>
          <span>Total Orders</span>
          <h2>{orders.length}</h2>
        </div>

        <div className="orders-stat-card">
          <div className="orders-stat-icon pending"><Clock /></div>
          <span>Pending</span>
          <h2>{pendingCount}</h2>
        </div>

        <div className="orders-stat-card">
          <div className="orders-stat-icon preparing"><ChefHat /></div>
          <span>Preparing</span>
          <h2>{preparingCount}</h2>
        </div>

        <div className="orders-stat-card">
          <div className="orders-stat-icon ready"><PackageCheck /></div>
          <span>Ready</span>
          <h2>{readyCount}</h2>
        </div>

        <div className="orders-stat-card">
          <div className="orders-stat-icon revenue"><CheckCircle /></div>
          <span>Completed Revenue</span>
          <h2>ETB {totalRevenue.toFixed(2)}</h2>
        </div>
      </div>

      <div className="orders-toolbar">
        <div className="orders-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search order, customer or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Orders</option>
          {statuses.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      <div className="orders-list">
        {filteredOrders.length === 0 ? (
          <div className="orders-empty">
            <ShoppingBag size={42} />
            <h3>No Orders Found</h3>
            <p>Customer orders will appear here.</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <article className="admin-order-card" key={order.id}>
              <div className="admin-order-top">
                <div>
                  <span className="order-id-label">ORDER ID</span>
                  <h3>{order.id}</h3>
                  <p>{formatDate(order.createdAt)}</p>
                </div>

                <div className={`order-status-badge ${(order.status || "Pending").toLowerCase()}`}>
                  {getStatusIcon(order.status)}
                  {order.status || "Pending"}
                </div>
              </div>

              <div className="admin-order-customer">
                <div>
                  <span>Customer</span>
                  <strong>{order.customerName || "Guest"}</strong>
                </div>
                <div>
                  <span>Phone</span>
                  <strong>{order.phone || "N/A"}</strong>
                </div>
                <div>
                  <span>Order Type</span>
                  <strong>{order.orderType || "Dine In"}</strong>
                </div>
                <div>
                  <span>Total</span>
                  <strong>ETB {Number(order.total || 0).toFixed(2)}</strong>
                </div>
              </div>

              <div className="admin-order-items">
                <h4>Ordered Items</h4>
                {(order.items || []).map((item, index) => (
                  <div className="admin-order-item" key={item.id ?? index}>
                    <span>{item.name} × {item.quantity}</span>
                    <strong>
                      ETB {(Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="admin-order-bottom">
                <label>Update Order Status</label>
                <select
                  value={order.status || "Pending"}
                  onChange={(e) => updateStatus(order.id, e.target.value)}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>

                <button
                  className="orders-view-btn"
                  onClick={() => setSelectedOrder(order)}
                >
                  <Eye size={16} />
                  View Details
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {selectedOrder && (
        <div className="order-modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="order-details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="order-modal-header">
              <div>
                <span>ORDER DETAILS</span>
                <h2>{selectedOrder.id}</h2>
              </div>
              <button onClick={() => setSelectedOrder(null)} aria-label="Close">
                <X />
              </button>
            </div>

            <div className="order-modal-info">
              <div><CalendarDays size={17} /><span>{formatDate(selectedOrder.createdAt)}</span></div>
              <div><Phone size={17} /><span>{selectedOrder.phone || "No phone number"}</span></div>
              <div><ShoppingBag size={17} /><span>{selectedOrder.customerName || "Guest"} · {selectedOrder.orderType || "Dine In"}</span></div>
            </div>

            <h3 className="order-modal-section-title">Items Ordered</h3>

            {(selectedOrder.items || []).map((item, index) => (
              <div className="order-modal-item" key={item.id ?? index}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.quantity} × ETB {Number(item.price || 0).toFixed(2)}</span>
                </div>
                <strong>ETB {(Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)}</strong>
              </div>
            ))}

            <div className="order-modal-totals">
              <div><span>Subtotal</span><strong>ETB {Number(selectedOrder.subtotal || 0).toFixed(2)}</strong></div>
              <div><span>Tax</span><strong>ETB {Number(selectedOrder.tax || 0).toFixed(2)}</strong></div>
              <div className="order-modal-grand-total">
                <span>Total</span>
                <strong>ETB {Number(selectedOrder.total || 0).toFixed(2)}</strong>
              </div>
            </div>

            <div className="order-modal-status">
              <label>Status</label>
              <select
                value={selectedOrder.status || "Pending"}
                onChange={(e) => updateStatus(selectedOrder.id, e.target.value)}
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
