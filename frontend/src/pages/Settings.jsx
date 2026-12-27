
import { useState } from "react";
import {
  Settings as SettingsIcon,
  Store,
  Phone,
  Mail,
  MapPin,
  Save,
  RotateCcw,
  Receipt,
  Percent,
  Coins,
  CheckCircle,
} from "lucide-react";

const defaultSettings = {
  cafeName: "WORKNESH CAFE",
  phone: "",
  email: "",
  address: "",
  currency: "ETB",
  taxRate: 15,
  receiptMessage: "Thank you for visiting WORKNESH CAFE. Come again!",
};

function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("workneshCafeSettings");
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [savedMessage, setSavedMessage] = useState("");

  const updateSetting = (field, value) => {
    setSettings((current) => ({
      ...current,
      [field]: value,
    }));
    setSavedMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    const tax = Number(settings.taxRate);

    if (!settings.cafeName.trim()) {
      alert("Please enter the café name.");
      return;
    }

    if (!Number.isFinite(tax) || tax < 0 || tax > 100) {
      alert("Tax rate must be between 0 and 100.");
      return;
    }

    const updatedSettings = {
      ...settings,
      cafeName: settings.cafeName.trim(),
      taxRate: tax,
    };

    localStorage.setItem(
      "workneshCafeSettings",
      JSON.stringify(updatedSettings)
    );

    setSettings(updatedSettings);
    setSavedMessage("Settings saved successfully!");
  };

  const handleReset = () => {
    if (!window.confirm("Reset all settings to default values?")) {
      return;
    }

    localStorage.removeItem("workneshCafeSettings");
    setSettings(defaultSettings);
    setSavedMessage("Settings restored to default.");
  };

  return (
    <section className="page-content settings-page">
      <div className="welcome-row">
        <div>
          <p className="eyebrow">WORKNESH CAFE / CONFIGURATION</p>
          <h1>System Settings <span>✦</span></h1>
          <p className="welcome-subtitle">
            Manage your café information and system preferences.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave}>
        <section className="panel settings-panel">
          <div className="panel-heading">
            <div className="settings-heading-icon">
              <Store size={20} />
            </div>
            <div>
              <h3>Café Information</h3>
              <p>Update your business contact information.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="form-group">
              <label>Café Name</label>
              <div className="settings-input-icon">
                <Store size={17} />
                <input
                  required
                  value={settings.cafeName}
                  onChange={(e) =>
                    updateSetting("cafeName", e.target.value)
                  }
                  placeholder="Enter café name"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <div className="settings-input-icon">
                <Phone size={17} />
                <input
                  type="tel"
                  value={settings.phone}
                  onChange={(e) =>
                    updateSetting("phone", e.target.value)
                  }
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <div className="settings-input-icon">
                <Mail size={17} />
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) =>
                    updateSetting("email", e.target.value)
                  }
                  placeholder="Enter email address"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Business Address</label>
              <div className="settings-input-icon">
                <MapPin size={17} />
                <input
                  value={settings.address}
                  onChange={(e) =>
                    updateSetting("address", e.target.value)
                  }
                  placeholder="Enter café address"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="panel settings-panel">
          <div className="panel-heading">
            <div className="settings-heading-icon">
              <SettingsIcon size={20} />
            </div>
            <div>
              <h3>Business Preferences</h3>
              <p>Configure currency and tax preferences.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="form-group">
              <label>Currency</label>
              <div className="settings-input-icon">
                <Coins size={17} />
                <select
                  value={settings.currency}
                  onChange={(e) =>
                    updateSetting("currency", e.target.value)
                  }
                >
                  <option value="ETB">ETB - Ethiopian Birr</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Tax Rate (%)</label>
              <div className="settings-input-icon">
                <Percent size={17} />
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={settings.taxRate}
                  onChange={(e) =>
                    updateSetting("taxRate", e.target.value)
                  }
                />
              </div>
            </div>
          </div>
        </section>

        <section className="panel settings-panel">
          <div className="panel-heading">
            <div className="settings-heading-icon">
              <Receipt size={20} />
            </div>
            <div>
              <h3>Receipt Settings</h3>
              <p>Customize the message displayed on receipts.</p>
            </div>
          </div>

          <div className="form-group">
            <label>Receipt Footer Message</label>
            <textarea
              rows="4"
              value={settings.receiptMessage}
              onChange={(e) =>
                updateSetting("receiptMessage", e.target.value)
              }
              placeholder="Enter receipt message..."
            />
          </div>

          <div className="receipt-preview">
            <div className="receipt-preview-heading">
              <Receipt size={18} />
              <strong>Receipt Preview</strong>
            </div>
            <h3>{settings.cafeName || "YOUR CAFE NAME"}</h3>
            <p>{settings.phone || "Your phone number"}</p>
            <p>{settings.address || "Your business address"}</p>
            <div className="receipt-preview-line" />
            <p>Thank you for your purchase!</p>
            <strong>{settings.receiptMessage}</strong>
            <div className="receipt-preview-line" />
            <small>
              Currency: {settings.currency} | Tax: {settings.taxRate}%
            </small>
          </div>
        </section>

        <div className="settings-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={handleReset}
          >
            <RotateCcw size={17} /> Reset Settings
          </button>

          <button type="submit" className="primary-button">
            <Save size={18} /> Save Settings
          </button>
        </div>

        {savedMessage && (
          <div className="settings-success">
            <CheckCircle size={18} />
            {savedMessage}
          </div>
        )}
      </form>

      <footer className="dashboard-footer">
        <span>© 2026 WORKNESH CAFE Management System</span>
        <span>Crafted with care <span className="heart">♥</span></span>
      </footer>

      <p className="demo-notice">
        Settings are saved in this browser only. Database synchronization will be added later.
      </p>
    </section>
  );
}

export default Settings;
