
import { useState } from "react";
import { X, Smartphone, CreditCard, Banknote, CheckCircle } from "lucide-react";
import "./PaymentModal.css";

function PaymentModal({ isOpen, onClose, onConfirm, total }) {
  const [method, setMethod] = useState("Telebirr");
  const [processing, setProcessing] = useState(false);

  if (!isOpen) return null;

  const methods = [
    { name: "Telebirr", icon: Smartphone },
    { name: "CBE Birr", icon: Smartphone },
    { name: "Bank Card", icon: CreditCard },
    { name: "Cash at Counter", icon: Banknote },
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
        <button className="payment-close" onClick={onClose}>
          <X size={22} />
        </button>

        <div className="payment-heading">
          <div className="payment-icon">
            <CreditCard size={28} />
          </div>
          <h2>Complete Payment</h2>
          <p>Choose your preferred payment method</p>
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
              >
                <Icon size={22} />
                <span>{item.name}</span>
                {method === item.name && (
                  <CheckCircle size={20} className="payment-check" />
                )}
              </button>
            );
          })}
        </div>

        <div className="payment-demo-notice">
          Demo payment only. No real money will be transferred.
        </div>

        <button
          className="payment-confirm"
          onClick={handlePayment}
          disabled={processing}
        >
          {processing ? "Processing..." : `Confirm ${method}`}
        </button>

        <button className="payment-cancel" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default PaymentModal;
