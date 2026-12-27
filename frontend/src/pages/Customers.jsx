
import { useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Pencil,
  Trash2,
  X,
  ShoppingBag,
  Wallet,
  Phone,
  Mail,
} from "lucide-react";

const initialCustomers = [
  {
    id: 1,
    name: "Abebe Kebede",
    phone: "0912345678",
    email: "abebe@example.com",
    orders: 12,
    spent: 2450,
  },
  {
    id: 2,
    name: "Mekdes Alemu",
    phone: "0923456789",
    email: "mekdes@example.com",
    orders: 8,
    spent: 1680,
  },
  {
    id: 3,
    name: "Dawit Tadesse",
    phone: "0934567890",
    email: "dawit@example.com",
    orders: 5,
    spent: 950,
  },
];

function Customers() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const totalOrders = customers.reduce(
    (sum, customer) => sum + Number(customer.orders),
    0
  );

  const totalSpent = customers.reduce(
    (sum, customer) => sum + Number(customer.spent),
    0
  );

  const filteredCustomers = customers.filter((customer) => {
    const query = search.toLowerCase();

    return (
      customer.name.toLowerCase().includes(query) ||
      customer.phone.toLowerCase().includes(query) ||
      customer.email.toLowerCase().includes(query)
    );
  });

  const openAddModal = () => {
    setEditingCustomer(null);
    setForm({
      name: "",
      phone: "",
      email: "",
    });
    setShowModal(true);
  };

  const openEditModal = (customer) => {
    setEditingCustomer(customer);
    setForm({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      alert("Please enter customer name and phone number.");
      return;
    }

    if (editingCustomer) {
      setCustomers((current) =>
        current.map((customer) =>
          customer.id === editingCustomer.id
            ? {
                ...customer,
                name: form.name.trim(),
                phone: form.phone.trim(),
                email: form.email.trim(),
              }
            : customer
        )
      );
    } else {
      const newCustomer = {
        id: Date.now(),
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        orders: 0,
        spent: 0,
      };

      setCustomers((current) => [newCustomer, ...current]);
    }

    setShowModal(false);
  };

  const deleteCustomer = (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) {
      return;
    }

    setCustomers((current) =>
      current.filter((customer) => customer.id !== id)
    );
  };

  return (
    <>
      <section className="page-content customers-page">
        <div className="welcome-row">
          <div>
            <p className="eyebrow">WORKNESH CAFE / CUSTOMER MANAGEMENT</p>
            <h1>Customer Management <span>✦</span></h1>
            <p className="welcome-subtitle">
              Manage customer information and track their activity.
            </p>
          </div>

          <button className="primary-button" onClick={openAddModal}>
            <UserPlus size={18} /> Add Customer
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon"><Users size={21} /></div>
            <p className="stat-title">Total Customers</p>
            <h2>{customers.length}</h2>
            <div className="stat-change positive">Registered customers</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><ShoppingBag size={21} /></div>
            <p className="stat-title">Total Orders</p>
            <h2>{totalOrders}</h2>
            <div className="stat-change positive">Customer orders</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><Wallet size={21} /></div>
            <p className="stat-title">Total Customer Spending</p>
            <h2>ETB {totalSpent.toLocaleString()}</h2>
            <div className="stat-change positive">Recorded purchases</div>
          </div>
        </div>

        <section className="panel orders-panel">
          <div className="panel-heading">
            <div>
              <h3>Customers List</h3>
              <p>View and manage your café customers.</p>
            </div>
          </div>

          <div className="products-toolbar">
            <div className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, phone or email..."
              />
            </div>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>PHONE</th>
                  <th>EMAIL</th>
                  <th>ORDERS</th>
                  <th>TOTAL SPENT</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-name-cell">
                        <div className="customer-avatar">
                          {customer.name.charAt(0).toUpperCase()}
                        </div>
                        <strong>{customer.name}</strong>
                      </div>
                    </td>

                    <td>
                      <span className="customer-contact">
                        <Phone size={14} />
                        {customer.phone}
                      </span>
                    </td>

                    <td>
                      <span className="customer-contact">
                        <Mail size={14} />
                        {customer.email || "Not provided"}
                      </span>
                    </td>

                    <td>{customer.orders}</td>

                    <td className="customer-spent">
                      ETB {Number(customer.spent).toLocaleString()}
                    </td>

                    <td>
                      <div className="customer-actions">
                        <button
                          className="edit-action"
                          title="Edit customer"
                          onClick={() => openEditModal(customer)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="delete-action"
                          title="Delete customer"
                          onClick={() => deleteCustomer(customer.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredCustomers.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-products">
                      No customers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>© 2026 WORKNESH CAFE Management System</span>
          <span>Crafted with care <span className="heart">♥</span></span>
        </footer>

        <p className="demo-notice">
          Sample customer data. Changes are currently held in browser memory only.
        </p>
      </section>

      {showModal && (
        <div className="product-modal-overlay">
          <div className="product-modal">
            <div className="product-modal-header">
              <div>
                <p className="eyebrow">WORKNESH CAFE / CUSTOMERS</p>
                <h2>
                  {editingCustomer ? "Edit Customer" : "Add New Customer"}
                </h2>
              </div>

              <button
                className="icon-button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Customer Name</label>
              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Enter customer name"
              />

              <label>Phone Number</label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                placeholder="Enter phone number"
              />

              <label>Email Address (Optional)</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="Enter email address"
              />

              <div className="product-modal-actions">
                <button
                  type="button"
                  className="filter-button"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  {editingCustomer ? (
                    <><Pencil size={17} /> Update Customer</>
                  ) : (
                    <><UserPlus size={17} /> Save Customer</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Customers;
