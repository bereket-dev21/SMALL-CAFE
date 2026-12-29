
import { useState } from "react";
import {
  X,
  CreditCard,
  Banknote,
  CheckCircle,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

import "./PaymentModal.css";

const methods = [
  {
    name: "Telebirr",
    description: "Mobile money payment",
    logo: "https://logo.et/logos/telebirr/telebirr-logo-495.png",
    logoClass: "telebirr-logo",
  },
  {
    name: "CBE Birr",
    description: "Commercial Bank mobile payment",
    logo: "https://logo.et/logos/commercial-bank-of-ethiopia/commercial-bank-of-ethiopia-logo-1024.png",
    logoClass: "cbe-logo",
  },
  {
    name: "Bank Card",
    description: "Debit or credit card",
    icon: CreditCard,
  },
  {
    name: "Cash at Counter",
    description: "Pay when you collect your order",
    icon: Banknote,
  },
];

function PaymentModal({ isOpen, onClose, onConfirm, total }) {
  const [method, setMethod] = useState("Telebirr");
  const [processing, setProcessing] = useState(false);

  if (!isOpen) return null;

  const handlePayment = () => {
    if (processing) return;

    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      onConfirm(method);
    }, 1200);
  };

  return (
    <div className="payment-overlay" onClick={onClose}>
      <div
        className="payment-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="payment-close"
          onClick={onClose}
          disabled={processing}
        >
          <X size={21} />
        </button>

        <div className="payment-heading">
          <div className="payment-icon">
            <CreditCard size={27} />
          </div>

          <h2>Complete Payment</h2>
          <p>Choose your preferred payment method</p>
        </div>

        <div className="payment-total">
          <span>Total Amount</span>
          <h1>ETB {Number(total || 0).toFixed(2)}</h1>
        </div>

        <h3 className="payment-method-title">
          Select Payment Method
        </h3>

        <div className="payment-methods">
          {methods.map((item) => {
            const Icon = item.icon;
            const selected = method === item.name;

            return (
              <button
                key={item.name}
                type="button"
                className={`payment-method ${
                  selected ? "selected" : ""
                }`}
                onClick={() => setMethod(item.name)}
                disabled={processing}
              >
                <div className="payment-method-icon">
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={`${item.name} logo`}
                      className={item.logoClass}
                    />
                  ) : (
                    Icon && <Icon size={25} />
                  )}
                </div>

                <div className="payment-method-info">
                  <strong>{item.name}</strong>
                  <span>{item.description}</span>
                </div>

                <div className="payment-method-check">
                  {selected && <CheckCircle size={20} />}
                </div>
              </button>
            );
          })}
        </div>

        <div className="payment-demo-notice">
          <ShieldCheck size={18} />
          <span>
            Demo payment only. No real money will be transferred.
          </span>
        </div>

        <button
          className="payment-confirm"
          onClick={handlePayment}
          disabled={processing}
        >
          {processing ? (
            <>
              <LoaderCircle className="payment-spinner" size={19} />
              Processing...
            </>
          ) : (
            <>
              Confirm {method}
              <CheckCircle size={19} />
            </>
          )}
        </button>

        <button
          className="payment-cancel"
          onClick={onClose}
          disabled={processing}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default PaymentModal;
