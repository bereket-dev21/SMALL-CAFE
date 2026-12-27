
import { useEffect, useState } from "react";
import {
  Coffee,
  Printer,
  ArrowLeft,
  CheckCircle,
  Receipt,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./CustomerReceipt.css";

function CustomerReceipt() {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const savedOrder = JSON.parse(
        localStorage.getItem("lastCafeOrder") || "null"
      );

      setOrder(savedOrder);
    } catch {
      setOrder(null);
    }
  }, []);

  const printReceipt = () => {
    window.print();
  };

  if (!order) {
    return (
      <div className="receipt-empty">
        <Receipt size={55} />
        <h2>No Receipt Found</h2>
        <p>Please place an order first to generate your receipt.</p>
        <button onClick={() => navigate("/customer")}>
          <ArrowLeft size={17} />
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="customer-receipt-page">
      <div className="receipt-actions no-print">
        <button onClick={() => navigate("/customer/orders")}>
          <ArrowLeft size={17} />
          My Orders
        </button>

        <button className="receipt-print-btn" onClick={printReceipt}>
          <Printer size={18} />
          Print Receipt
        </button>
      </div>

      <div className="receipt-paper">
        <div className="receipt-brand">
          <div className="receipt-logo">
            <Coffee size={30} />
          </div>
          <h1>WORKNESH CAFE</h1>
          <span>FRESH TASTE · GREAT EXPERIENCE</span>
          <p>Thank you for choosing us!</p>
        </div>

        <div className="receipt-success">
          <CheckCircle size={20} />
          ORDER PLACED SUCCESSFULLY
        </div>

        <div className="receipt-divider" />

        <div className="receipt-info">
          <div>
            <span>Order ID</span>
            <strong>{order.id}</strong>
          </div>

          <div>
            <span>Date</span>
            <strong>
              {new Date(order.createdAt).toLocaleString()}
            </strong>
          </div>

          <div>
            <span>Customer</span>
            <strong>{order.customerName}</strong>
          </div>

          <div>
            <span>Phone</span>
            <strong>{order.phone || "N/A"}</strong>
          </div>

          <div>
            <span>Order Type</span>
            <strong>{order.orderType}</strong>
          </div>

          <div>
            <span>Status</span>
            <strong className="receipt-pending">
              {order.status || "Pending"}
            </strong>
          </div>
        </div>

        <div className="receipt-divider" />

        <h3 className="receipt-items-title">ORDER DETAILS</h3>

        <div className="receipt-table">
          <div className="receipt-table-head">
            <span>ITEM</span>
            <span>QTY</span>
            <span>PRICE</span>
          </div>

          {order.items?.map((item, index) => (
            <div className="receipt-table-row" key={`${item.id}-${index}`}>
              <span>{item.name}</span>
              <span>{item.quantity}</span>
              <span>
                {(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="receipt-divider" />

        <div className="receipt-calculations">
          <div>
            <span>Subtotal</span>
            <strong>ETB {Number(order.subtotal || 0).toFixed(2)}</strong>
          </div>

          <div>
            <span>Tax (15%)</span>
            <strong>ETB {Number(order.tax || 0).toFixed(2)}</strong>
          </div>

          <div className="receipt-grand-total">
            <span>TOTAL</span>
            <strong>
              ETB {Number(order.total || 0).toFixed(2)}
            </strong>
          </div>
        </div>

        <div className="receipt-divider" />

        <div className="receipt-thank-you">
          <h2>THANK YOU!</h2>
          <p>We appreciate your visit.</p>
          <span>COME AGAIN ❤️</span>
        </div>

        <div className="receipt-footer">
          WORKNESH CAFE · CUSTOMER COPY
        </div>
      </div>
    </div>
  );
}

export default CustomerReceipt;
