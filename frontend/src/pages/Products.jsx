
import { useState } from "react";
import {
  Coffee,
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  X,
  Filter,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const initialProducts = [
  { id: 1, name: "Macchiato", category: "Coffee", price: 120, stock: 45, icon: "☕" },
  { id: 2, name: "Cappuccino", category: "Coffee", price: 150, stock: 32, icon: "🥤" },
  { id: 3, name: "Espresso", category: "Coffee", price: 80, stock: 50, icon: "☕" },
  { id: 4, name: "Latte", category: "Coffee", price: 140, stock: 28, icon: "🥛" },
  { id: 5, name: "Black Tea", category: "Tea", price: 40, stock: 60, icon: "🍵" },
  { id: 6, name: "Milk Tea", category: "Tea", price: 60, stock: 40, icon: "🫖" },
  { id: 7, name: "Fresh Juice", category: "Drinks", price: 100, stock: 25, icon: "🧃" },
  { id: 8, name: "Sandwich", category: "Food", price: 130, stock: 20, icon: "🥪" },
  { id: 9, name: "Cake", category: "Food", price: 90, stock: 15, icon: "🍰" },
  { id: 10, name: "Fasting Bread", category: "Food", price: 35, stock: 35, icon: "🥖" },
];

function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "Coffee",
    price: "",
    stock: "",
    icon: "☕",
  });

  const categories = ["All", "Coffee", "Tea", "Drinks", "Food"];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const totalValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0
  );

  const openAddForm = () => {
    setEditingId(null);
    setForm({
      name: "",
      category: "Coffee",
      price: "",
      stock: "",
      icon: "☕",
    });
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      icon: product.icon,
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || Number(form.price) <= 0 || Number(form.stock) < 0) {
      alert("Please enter a valid product name, price and stock.");
      return;
    }

    const productData = {
      ...form,
      name: form.name.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
    };

    if (editingId !== null) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editingId
            ? { ...product, ...productData }
            : product
        )
      );
    } else {
      setProducts((current) => [
        ...current,
        { id: Date.now(), ...productData },
      ]);
    }

    setShowForm(false);
  };

  const deleteProduct = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this product?");

    if (confirmed) {
      setProducts((current) => current.filter((product) => product.id !== id));
    }
  };

  return (
    <>
      <section className="page-content">
        <div className="welcome-row">
          <div>
            <p className="eyebrow">WORKNESH CAFE / MANAGEMENT</p>
            <h1>Products Management <span>✦</span></h1>
            <p className="welcome-subtitle">
              Manage your cafe products, prices and stock.
            </p>
          </div>

          <button className="primary-button" onClick={openAddForm}>
            <Plus size={18} /> Add New Product
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon"><Package size={21} /></div>
            <p className="stat-title">Total Products</p>
            <h2>{products.length}</h2>
            <div className="stat-change positive">Active products</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><Coffee size={21} /></div>
            <p className="stat-title">Categories</p>
            <h2>{new Set(products.map((p) => p.category)).size}</h2>
            <div className="stat-change positive">Product categories</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><Package size={21} /></div>
            <p className="stat-title">Total Stock</p>
            <h2>{products.reduce((sum, p) => sum + p.stock, 0)}</h2>
            <div className="stat-change positive">Available items</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><Filter size={21} /></div>
            <p className="stat-title">Stock Value</p>
            <h2>ETB {totalValue.toLocaleString()}</h2>
            <div className="stat-change positive">Estimated value</div>
          </div>
        </div>

        <section className="panel orders-panel">
          <div className="panel-heading">
            <div>
              <h3>All Products</h3>
              <p>View and manage your cafe products.</p>
            </div>
          </div>

          <div className="products-toolbar">
            <div className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
              />
            </div>

            <div className="product-filters">
              {categories.map((item) => (
                <button
                  key={item}
                  className={`filter-button ${category === item ? "selected" : ""}`}
                  onClick={() => setCategory(item)}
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
                  <th>PRODUCT</th>
                  <th>CATEGORY</th>
                  <th>PRICE</th>
                  <th>STOCK</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <span className="product-table-name">
                        <span className="product-emoji">{product.icon}</span>
                        {product.name}
                      </span>
                    </td>
                    <td>{product.category}</td>
                    <td className="amount">ETB {product.price}</td>
                    <td>{product.stock}</td>
                    <td>
                      <span className={`status ${product.stock > 0 ? "completed" : "pending"}`}>
                        {product.stock > 0 ? "Available" : "Out of stock"}
                      </span>
                    </td>
                    <td>
                      <div className="product-actions">
                        <button
                          className="icon-button"
                          title="Edit product"
                          onClick={() => openEditForm(product)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="icon-button delete-action"
                          title="Delete product"
                          onClick={() => deleteProduct(product.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-products">
                      No products found.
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
          Product data is currently stored in browser memory only. Database connection will be added later.
        </p>
      </section>

      {showForm && (
        <div className="product-modal-overlay">
          <div className="product-modal">
            <div className="product-modal-header">
              <div>
                <p className="eyebrow">WORKNESH CAFE</p>
                <h2>{editingId !== null ? "Edit Product" : "Add New Product"}</h2>
              </div>

              <button
                className="icon-button"
                onClick={() => setShowForm(false)}
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Product Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter product name"
              />

              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="Coffee">Coffee</option>
                <option value="Tea">Tea</option>
                <option value="Drinks">Drinks</option>
                <option value="Food">Food</option>
              </select>

              <label>Price (ETB)</label>
              <input
                required
                type="number"
                min="0.01"
                step="0.01"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="Enter price"
              />

              <label>Stock Quantity</label>
              <input
                required
                type="number"
                min="0"
                step="1"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                placeholder="Enter stock quantity"
              />

              <label>Product Icon</label>
              <input
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                placeholder="☕"
              />

              <div className="product-modal-actions">
                <button
                  type="button"
                  className="filter-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  <Plus size={17} />
                  {editingId !== null ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Products;
