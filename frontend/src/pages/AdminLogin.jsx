
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Coffee,
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (
      email.trim().toLowerCase() === "admin@workneshcafe.com" &&
      password === "Admin@123"
    ) {
      localStorage.setItem("cafeAdminLoggedIn", "true");

      // Navigate to the protected admin dashboard
      window.location.href = "/";
    } else {
      setError("Incorrect email or password.");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-background-shape shape-one"></div>
      <div className="login-background-shape shape-two"></div>

      <div className="admin-login-card">
        <div className="login-logo">
          <div className="login-logo-icon">
            <Coffee size={30} />
          </div>

          <h1>
            WORKNESH <span>CAFE</span>
          </h1>

          <p>CAFE MANAGEMENT SYSTEM</p>
        </div>

        <div className="login-heading">
          <div className="login-shield">
            <ShieldCheck size={25} />
          </div>

          <h2>Admin Login</h2>
          <p>Welcome back! Sign in to your dashboard.</p>
        </div>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>

          <div className="login-input-group">
            <Mail size={19} />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="login-input-group">
            <LockKeyhole size={19} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="login-submit-btn"
          >
            Sign In <ArrowRight size={19} />
          </button>
        </form>

        <div className="login-footer">
          <ShieldCheck size={16} />
          <span>Authorized Admin Access Only</span>
        </div>

        <button
          className="back-customer-btn"
          onClick={() => navigate("/customer")}
        >
          Back to Customer Page
        </button>
      </div>

      <p className="login-copyright">
        © 2026 WORKNESH CAFE. All Rights Reserved.
      </p>
    </div>
  );
}

export default AdminLogin;
