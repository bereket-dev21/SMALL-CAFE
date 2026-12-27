
import { useState } from "react";
import {
  Receipt,
  Plus,
  Search,
  Trash2,
  X,
  Wallet,
  TrendingDown,
  CalendarDays,
} from "lucide-react";

const initialExpenses = [
  { id: 1, title: "Coffee Beans Purchase", category: "Inventory", amount: 2500, date: "2026-12-20", note: "Monthly coffee supply" },
  { id: 2, title: "Shop Rent", category: "Rent", amount: 5000, date: "2026-12-18", note: "Monthly shop rent" },
  { id: 3, title: "Electricity Bill", category: "Utilities", amount: 850, date: "2026-12-16", note: "Electricity payment" },
  { id: 4, title: "Staff Salary", category: "Salary", amount: 3500, date: "2026-12-15", note: "Staff monthly salary" },
  { id: 5, title: "Water Bill", category: "Utilities", amount: 300, date: "2026-12-12", note: "Water payment" },
];

const categories = [
  "Inventory",
  "Rent",
  "Utilities",
  "Salary",
  "Transport",
  "Maintenance",
  "Other",
];

function Expenses() {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "Inventory",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    note: "",
  });

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const thisMonthExpenses = expenses
    .filter((expense) => {
      const date = new Date(`${expense.date}T00:00:00`);
      const now = new Date();
      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    })
    .reduce((sum, expense) => sum + Number(expense.amount), 0);

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch =
      expense.title.toLowerCase().includes(search.toLowerCase()) ||
      expense.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || expense.category === filter;

    return matchesSearch && matchesFilter;
  });

  const openAddModal = () => {
    setForm({
      title: "",
      category: "Inventory",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      note: "",
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const amount = Number(form.amount);

    if (!form.title.trim() || !Number.isFinite(amount) || amount <= 0 || !form.date) {
      alert("Please enter a valid expense title, amount and date.");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title: form.title.trim(),
      category: form.category,
      amount,
      date: form.date,
      note: form.note.trim() || "No note",
    };

    setExpenses((current) => [newExpense, ...current]);
    setShowModal(false);
  };

  const deleteExpense = (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    setExpenses((current) =>
      current.filter((expense) => expense.id !== id)
    );
  };

  return (
    <>
      <section className="page-content expenses-page">
        <div className="welcome-row">
          <div>
            <p className="eyebrow">WORKNESH CAFE / FINANCIAL MANAGEMENT</p>
            <h1>Expense Management <span>✦</span></h1>
            <p className="welcome-subtitle">
              Record, track and manage your café expenses.
            </p>
          </div>

          <button className="primary-button" onClick={openAddModal}>
            <Plus size={18} /> Add Expense
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon"><Receipt size={21} /></div>
            <p className="stat-title">Total Expenses</p>
            <h2>ETB {totalExpenses.toLocaleString()}</h2>
            <div className="stat-change negative">All recorded expenses</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><Wallet size={21} /></div>
            <p className="stat-title">This Month</p>
            <h2>ETB {thisMonthExpenses.toLocaleString()}</h2>
            <div className="stat-change negative">Current month spending</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><TrendingDown size={21} /></div>
            <p className="stat-title">Expense Records</p>
            <h2>{expenses.length}</h2>
            <div className="stat-change positive">Total transactions</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><CalendarDays size={21} /></div>
            <p className="stat-title">Average Expense</p>
            <h2>
              ETB {expenses.length
                ? Math.round(totalExpenses / expenses.length).toLocaleString()
                : 0}
            </h2>
            <div className="stat-change positive">Per expense record</div>
          </div>
        </div>

        <section className="panel orders-panel">
          <div className="panel-heading">
            <div>
              <h3>Expense Records</h3>
              <p>View and manage all recorded expenses.</p>
            </div>
          </div>

          <div className="products-toolbar">
            <div className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search expenses..."
              />
            </div>

            <div className="product-filters">
              {["All", ...categories].map((category) => (
                <button
                  key={category}
                  className={`filter-button ${filter === category ? "selected" : ""}`}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>EXPENSE</th>
                  <th>CATEGORY</th>
                  <th>DATE</th>
                  <th>AMOUNT</th>
                  <th>NOTE</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredExpenses.map((expense) => (
                  <tr key={expense.id}>
                    <td><strong>{expense.title}</strong></td>
                    <td>
                      <span className="category-badge">
                        {expense.category}
                      </span>
                    </td>
                    <td>{expense.date}</td>
                    <td className="expense-amount">
                      ETB {Number(expense.amount).toLocaleString()}
                    </td>
                    <td>{expense.note}</td>
                    <td>
                      <button
                        className="delete-action"
                        title="Delete expense"
                        onClick={() => deleteExpense(expense.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredExpenses.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-products">
                      No expenses found.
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
          Sample expense data. Changes are currently held in browser memory only.
        </p>
      </section>

      {showModal && (
        <div className="product-modal-overlay">
          <div className="product-modal">
            <div className="product-modal-header">
              <div>
                <p className="eyebrow">WORKNESH CAFE / FINANCE</p>
                <h2>Add New Expense</h2>
              </div>

              <button
                className="icon-button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Expense Title</label>
              <input
                required
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                placeholder="e.g. Coffee purchase"
              />

              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Amount (ETB)</label>
                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={form.amount}
                    onChange={(e) =>
                      setForm({ ...form, amount: e.target.value })
                    }
                    placeholder="Enter amount"
                  />
                </div>
              </div>

              <label>Date</label>
              <input
                required
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm({ ...form, date: e.target.value })
                }
              />

              <label>Note (Optional)</label>
              <textarea
                rows="3"
                value={form.note}
                onChange={(e) =>
                  setForm({ ...form, note: e.target.value })
                }
                placeholder="Add expense details..."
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
                  <Plus size={17} /> Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Expenses;
