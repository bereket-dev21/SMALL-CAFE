
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Coffee,
  Phone,
  User,
  ArrowRight,
  Utensils,
  ShieldCheck,
  LockKeyhole,
} from "lucide-react";

import CustomerMenu from "./CustomerMenu";
import "./CustomerDashboard.css";

function CustomerDashboard() {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
  });

  const [started, setStarted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!customer.name.trim() || !customer.phone.trim()) {
      alert("Please enter your name and phone number.");
      return;
    }

    if (!/^\+?[0-9]{9,15}$/.test(customer.phone.trim())) {
      alert("Please enter a valid phone number.");
      return;
    }

    const customerData = {
      name: customer.name.trim(),
      phone: customer.phone.trim(),
    };

    localStorage.setItem("cafeCustomer", JSON.stringify(customerData));

    setCustomer(customerData);
    setStarted(true);
  };

  if (started) {
    return <CustomerMenu />;
  }

  return (
    <div className="customer-welcome">
      <nav className="customer-nav">
        <div className="customer-brand">
          <div className="customer-logo">
            <Coffee size={25} />
          </div>

          <div>
            <h2>WORKNESH</h2>
            <span>CAFE EXPERIENCE</span>
          </div>
        </div>

        <div className="customer-nav-actions">
          <span className="customer-open">
            <span></span>
            OPEN NOW
          </span>

          <button
            className="customer-admin-btn"
            onClick={() => navigate("/admin-login")}
          >
            <LockKeyhole size={17} />
            Admin Login
          </button>
        </div>
      </nav>

      <main className="customer-hero">
        <div className="customer-hero-content">
          <span className="customer-tag">
            <Utensils size={15} />
            WELCOME TO WORKNESH CAFE
          </span>

          <h1>
            Your favorite taste,
            <br />
            <span>just one click away.</span>
          </h1>

          <p>
            Discover delicious coffee, fresh drinks and amazing food.
            Place your order easily and enjoy your experience.
          </p>

          <div className="customer-features">
            <div>
              <Coffee size={19} />
              <span>Fresh Coffee</span>
            </div>

            <div>
              <Utensils size={19} />
              <span>Delicious Food</span>
            </div>
          </div>
        </div>

        <form className="customer-form" onSubmit={handleSubmit}>
          <div className="form-icon">
            <Coffee size={28} />
          </div>

          <h2>Start Your Order</h2>
          <p>Enter your details to continue to our menu.</p>

          <label>Customer Name</label>

          <div className="customer-input">
            <User size={19} />
            <input
              type="text"
              placeholder="Enter your full name"
              value={customer.name}
              onChange={(e) =>
                setCustomer({ ...customer, name: e.target.value })
              }
              required
            />
          </div>

          <label>Phone Number</label>

          <div className="customer-input">
            <Phone size={19} />
            <input
              type="tel"
              placeholder="09XXXXXXXX"
              value={customer.phone}
              onChange={(e) =>
                setCustomer({ ...customer, phone: e.target.value })
              }
              required
            />
          </div>

          <button type="submit" className="customer-start-btn">
            Explore Menu
            <ArrowRight size={19} />
          </button>

          <div className="customer-secure">
            <ShieldCheck size={15} />
            Your information is used for your order only.
          </div>
        </form>
      </main>

      <footer className="customer-footer">
        <span>© 2026 WORKNESH CAFE</span>
        <span>MADE WITH LOVE ❤️</span>
      </footer>
    </div>
  );
}

export default CustomerDashboard;
