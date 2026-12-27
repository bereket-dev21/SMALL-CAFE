
import { useState } from "react";
import {
  Package,
  Boxes,
  Receipt,
  AlertTriangle,
  Search,
  ArrowDownToLine,
  ArrowUpFromLine,
  History,
  X,
} from "lucide-react";

const initialInventory = [
  { id: 1, name: "Coffee Beans", category: "Raw Materials", stock: 25, unit: "kg", minimum: 10, cost: 650 },
  { id: 2, name: "Milk", category: "Dairy", stock: 18, unit: "Liter", minimum: 8, cost: 85 },
  { id: 3, name: "Sugar", category: "Raw Materials", stock: 12, unit: "kg", minimum: 5, cost: 90 },
  { id: 4, name: "Tea Leaves", category: "Raw Materials", stock: 8, unit: "kg", minimum: 5, cost: 350 },
  { id: 5, name: "Bread", category: "Food", stock: 4, unit: "Pieces", minimum: 10, cost: 25 },
  { id: 6, name: "Water", category: "Drinks", stock: 35, unit: "Bottles", minimum: 10, cost: 20 },
  { id: 7, name: "Juice", category: "Drinks", stock: 15, unit: "Bottles", minimum: 5, cost: 55 },
  { id: 8, name: "Cooking Oil", category: "Raw Materials", stock: 3, unit: "Liter", minimum: 5, cost: 180 },
];

function Inventory() {
  const [items, setItems] = useState(initialInventory);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [movementType, setMovementType] = useState("in");
  const [history, setHistory] = useState([]);

  const [form, setForm] = useState({
    itemId: "",
    quantity: "",
    note: "",
  });

  const lowStock = items.filter((item) => item.stock <= item.minimum);
  const totalUnits = items.reduce((sum, item) => sum + item.stock, 0);
  const totalValue = items.reduce(
    (sum, item) => sum + item.stock * item.cost,
    0
  );

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Low Stock" && item.stock <= item.minimum) ||
      (filter === "Available" && item.stock > item.minimum);

    return matchesSearch && matchesFilter;
  });

  const openMovement = (type) => {
    setMovementType(type);
    setForm({ itemId: "", quantity: "", note: "" });
    setShowModal(true);
  };

  const handleMovement = (e) => {
    e.preventDefault();

    const quantity = Number(form.quantity);
    const itemId = Number(form.itemId);
    const selectedItem = items.find((item) => item.id === itemId);

    if (!selectedItem || !Number.isInteger(quantity) || quantity <= 0) {
      alert("Please select an item and enter a valid whole-number quantity.");
      return;
    }

    if (movementType === "out" && quantity > selectedItem.stock) {
      alert("Not enough stock available!");
      return;
    }

    setItems((current) =>
      current.map((item) =>
        item.id === itemId
          ? {
              ...item,
              stock:
                movementType === "in"
                  ? item.stock + quantity
                  : item.stock - quantity,
            }
          : item
      )
    );

    setHistory((current) => [
      {
        id: Date.now(),
        item: selectedItem.name,
        type: movementType,
        quantity,
        note: form.note.trim() || "No note",
        date: new Date().toLocaleString(),
      },
      ...current,
    ]);

    setShowModal(false);
  };

  return (
    <>
      <section className="page-content">
        <div className="welcome-row">
          <div>
            <p className="eyebrow">WORKNESH CAFE / STOCK CONTROL</p>
            <h1>Inventory Management <span>✦</span></h1>
            <p className="welcome-subtitle">
              Track supplies, stock movements and low-stock items.
            </p>
          </div>
        </div>

        <div className="inventory-actions">
          <button
            className="primary-button"
            onClick={() => openMovement("in")}
          >
            <ArrowDownToLine size={18} /> Stock In
          </button>

          <button
            className="inventory-out-button"
            onClick={() => openMovement("out")}
          >
            <ArrowUpFromLine size={18} /> Stock Out
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon"><Boxes size={21} /></div>
            <p className="stat-title">Inventory Items</p>
            <h2>{items.length}</h2>
            <div className="stat-change positive">Tracked materials</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><Package size={21} /></div>
            <p className="stat-title">Total Stock Units</p>
            <h2>{totalUnits}</h2>
            <div className="stat-change positive">Across all items</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><AlertTriangle size={21} /></div>
            <p className="stat-title">Low Stock Alerts</p>
            <h2>{lowStock.length}</h2>
            <div className="stat-change negative">Needs attention</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><Receipt size={21} /></div>
            <p className="stat-title">Stock Value</p>
            <h2>ETB {totalValue.toLocaleString()}</h2>
            <div className="stat-change positive">Estimated value</div>
          </div>
        </div>

        {lowStock.length > 0 && (
          <div className="inventory-alert">
            <AlertTriangle size={21} />
            <div>
              <strong>Low Stock Warning</strong>
              <p>
                {lowStock.map((item) => item.name).join(", ")} need restocking.
              </p>
            </div>
          </div>
        )}

        <section className="panel orders-panel">
          <div className="panel-heading">
            <div>
              <h3>Inventory Items</h3>
              <p>Monitor available supplies and stock levels.</p>
            </div>
          </div>

          <div className="products-toolbar">
            <div className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search inventory..."
              />
            </div>

            <div className="product-filters">
              {["All", "Available", "Low Stock"].map((item) => (
                <button
                  key={item}
                  className={`filter-button ${filter === item ? "selected" : ""}`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ITEM NAME</th>
                  <th>CATEGORY</th>
                  <th>STOCK</th>
                  <th>MINIMUM</th>
                  <th>UNIT COST</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {filteredItems.map((item) => {
                  const isLow = item.stock <= item.minimum;

                  return (
                    <tr key={item.id}>
                      <td><strong>{item.name}</strong></td>
                      <td>{item.category}</td>
                      <td className="amount">{item.stock} {item.unit}</td>
                      <td>{item.minimum} {item.unit}</td>
                      <td>ETB {item.cost}</td>
                      <td>
                        <span className={`status ${isLow ? "pending" : "completed"}`}>
                          {isLow ? "Low Stock" : "Available"}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {filteredItems.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-products">
                      No inventory items found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel orders-panel inventory-history">
          <div className="panel-heading">
            <div>
              <h3><History size={18} /> Stock Movement History</h3>
              <p>Recent stock in and stock out activities.</p>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>DATE</th>
                  <th>ITEM</th>
                  <th>MOVEMENT</th>
                  <th>QUANTITY</th>
                  <th>NOTE</th>
                </tr>
              </thead>

              <tbody>
                {history.map((record) => (
                  <tr key={record.id}>
                    <td>{record.date}</td>
                    <td>{record.item}</td>
                    <td>
                      <span className={`status ${record.type === "in" ? "completed" : "pending"}`}>
                        {record.type === "in" ? "Stock In" : "Stock Out"}
                      </span>
                    </td>
                    <td>{record.quantity}</td>
                    <td>{record.note}</td>
                  </tr>
                ))}

                {history.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty-products">
                      No stock movements recorded yet.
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
          Sample inventory data. Changes are currently held in browser memory only.
        </p>
      </section>

      {showModal && (
        <div className="product-modal-overlay">
          <div className="product-modal">
            <div className="product-modal-header">
              <div>
                <p className="eyebrow">WORKNESH CAFE / INVENTORY</p>
                <h2>{movementType === "in" ? "Stock In" : "Stock Out"}</h2>
              </div>

              <button
                className="icon-button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleMovement}>
              <label>Select Item</label>
              <select
                required
                value={form.itemId}
                onChange={(e) =>
                  setForm({ ...form, itemId: e.target.value })
                }
              >
                <option value="">Choose inventory item</option>
                {items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {item.stock} {item.unit} available
                  </option>
                ))}
              </select>

              <label>Quantity</label>
              <input
                required
                type="number"
                min="1"
                step="1"
                value={form.quantity}
                onChange={(e) =>
                  setForm({ ...form, quantity: e.target.value })
                }
                placeholder="Enter quantity"
              />

              <label>Note (Optional)</label>
              <input
                value={form.note}
                onChange={(e) =>
                  setForm({ ...form, note: e.target.value })
                }
                placeholder="Enter reason or supplier"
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
                  {movementType === "in"
                    ? <ArrowDownToLine size={17} />
                    : <ArrowUpFromLine size={17} />}
                  Confirm {movementType === "in" ? "Stock In" : "Stock Out"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Inventory;
