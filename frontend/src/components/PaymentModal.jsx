
import { useState } from "react";
import {
  X,
  Smartphone,
  CreditCard,
  Banknote,
  ShieldCheck,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import "./PaymentModal.css";

function PaymentModal({ isOpen, onClose, onConfirm, total }) {
  const [method, setMethod] = useState("Telebirr");
  const [processing, setProcessing] = useState(false);

  if (!isOpen) return null;

  const methods = [
    {
      name: "Telebirr",
      description: "Demo mobile payment",
      icon: Smartphone,
    },
    {
      name: "CBE Birr",
      description: "Demo CBE Birr payment",
      icon: Smartphone,
    },
    {
      name: "Bank Card",
      description: "Demo card payment",
      icon: CreditCard,
    },
    {
      name: "Cash at Counter",
      description: "Pay when you collect your order",
      icon: Banknote,
    },
  ];

  const handlePayment = () => {
    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      onConfirm(method);
    }, 1200);
  };

  return (
    <div className="payment-overlay">
      <div className="payment-modal">
        <div className="payment-header">
          <div>
            <span className="payment-label">WORKNESH CAFE</span>
            <h2>Choose Payment</h2>
            <p>Select your preferred payment method.</p>
          </div>

          <button
            className="payment-close"
            onClick={onClose}
            disabled={processing}
          >
            <X size={22} />
          </button>
        </div>

        <div className="payment-total">
          <span>Total Amount</span>
          <h1>ETB {Number(total || 0).toFixed(2)}</h1>
        </div>

        <div className="payment-methods">
          {methods.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`payment-method ${
                  method === item.name ? "selected" : ""
                }`}
                onClick={() => setMethod(item.name)}
                disabled={processing}
              >
                <div className="payment-method-icon">
                  <Icon size={23} />
                </div>

                <div className="payment-method-info">
                  <strong>{item.name}</strong>
                  <span>{item.description}</span>
                </div>

                <div className="payment-radio">
                  {method === item.name && (
                    <CheckCircle size={20} />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="demo-payment-notice">
          <ShieldCheck size={20} />
          <div>
            <strong>DEMO PAYMENT SYSTEM</strong>
            <p>
              No real money will be transferred. This is a simulation
              for testing your cafe application.
            </p>
          </div>
        </div>

        <button
          className="confirm-payment-btn"
          onClick={handlePayment}
          disabled={processing}
        >
          {processing ? (
            "Processing Demo Payment..."
          ) : (
            <>
              {method === "Cash at Counter"
                ? "Confirm Order"
                : "Confirm Demo Payment"}
              <ArrowRight size={19} />
            </>
          )}
        </button>

        <button
          className="payment-cancel-btn"
          onClick={onClose}
          disabled={processing}
        >
          Cancel
        </button>

        <div className="payment-secure">
          <ShieldCheck size={14} />
          Demo transaction only
        </div>
      </div>
    </div>
  );
}

export default PaymentModal;
