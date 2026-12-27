
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Clock,
  Coffee,
  PackageCheck,
  ChefHat,
  CheckCircle,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./CustomerOrders.css";

const statusSteps = [
  { name: "Pending", icon: Clock, description: "Order received" },
  { name: "Preparing", icon: ChefHat, description: "Kitchen is preparing" },
  { name: "Ready", icon: PackageCheck, description: "Ready to serve" },
  { name: "Completed", icon: CheckCircle, description: "Order completed" },
];

function CustomerOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  const loadOrders = () => {
    const customer = JSON.parse(
      localStorage.getItem("cafeCustomer") || "{}"
    );

    const allOrders = JSON.parse(
      localStorage.getItem("cafeOrders") || "[]"
    );

    const customerOrders = allOrders.filter(
      (order) => order.phone === customer.phone
    );

    setOrders(customerOrders.reverse());
  };

  useEffect(() => {
    loadOrders();

    const interval = setInterval(loadOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  const getStatusIndex = (status) => {
    return statusSteps.findIndex(
      (step) => step.name.toLowerCase() === status?.toLowerCase()
    );
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div className="customer-orders-page">
      <nav className="orders-navbar">
        <div className="orders-brand">
          <Coffee size={25} />
          <div>
            <h2>WORKNESH</h2>
            <span>MY ORDERS</span>
          </div>
        </div>

        <button onClick={() => navigate("/customer")}>
          <ArrowLeft size={17} />
          Back to Menu
        </button>
      </nav>

      <main className="orders-container">
        <div className="orders-heading">
          <span>ORDER MANAGEMENT</span>
          <h1>Track Your Orders</h1>
          <p>Follow your order progress in real time.</p>
        </div>

        <div className="orders-refresh">
          <RefreshCw size={15} />
          Automatically refreshes every 3 seconds
        </div>

        {orders.length === 0 ? (
          <div className="orders-empty">
            <ShoppingBag size={45} />
            <h2>No Orders Yet</h2>
            <p>Your orders will appear here after you place an order.</p>
            <button onClick={() => navigate("/customer")}>
              Explore Menu
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => {
              const activeIndex = getStatusIndex(order.status);

              return (
                <article className="order-card" key={order.id}>
                  <div className="order-card-header">
                    <div>
                      <span>ORDER ID</span>
                      <h2>{order.id}</h2>
                    </div>
                    <span className={`order-status status-${order.status?.toLowerCase()}`}>
                      {order.status || "Pending"}
                    </span>
                  </div>

                  <div className="order-date">
                    <Clock size={15} />
                    {formatDate(order.createdAt)}
                  </div>

                  <div className="order-progress">
                    {statusSteps.map((step, index) => {
                      const StepIcon = step.icon;
                      const completed = index <= activeIndex;

                      return (
                        <div
                          className={`progress-step ${completed ? "active" : ""}`}
                          key={step.name}
                        >
                          <div className="progress-icon">
                            <StepIcon size={19} />
                          </div>
                          <strong>{step.name}</strong>
                          <small>{step.description}</small>
                        </div>
                      );
                    })}
                  </div>

                  <div className="order-items">
                    <h3>Order Items</h3>
                    {order.items?.map((item, index) => (
                      <div className="order-item" key={`${item.id}-${index}`}>
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <strong>
                          {(item.price * item.quantity).toLocaleString()} ETB
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="order-total">
                    <span>Total Amount</span>
                    <strong>{Number(order.total || 0).toLocaleString()} ETB</strong>
                  </div>

                  <div className="order-type">
                    Order Type: <strong>{order.orderType || "Dine In"}</strong>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default CustomerOrders;
