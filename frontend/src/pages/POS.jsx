
import { useState } from "react";
import {
  Coffee, Search, Plus, Minus, Trash2,
  ShoppingCart, CreditCard, Banknote, Receipt, Printer, X
} from "lucide-react";
import "./POS.css";

const products = [
  { id: 1, name: "Macchiato", category: "Coffee", price: 120, emoji: "☕" },
  { id: 2, name: "Cappuccino", category: "Coffee", price: 150, emoji: "🥤" },
  { id: 3, name: "Espresso", category: "Coffee", price: 80, emoji: "☕" },
  { id: 4, name: "Latte", category: "Coffee", price: 140, emoji: "🥛" },
  { id: 5, name: "Black Tea", category: "Tea", price: 40, emoji: "🍵" },
  { id: 6, name: "Milk Tea", category: "Tea", price: 60, emoji: "🫖" },
  { id: 7, name: "Fresh Juice", category: "Drinks", price: 100, emoji: "🧃" },
  { id: 8, name: "Sandwich", category: "Food", price: 130, emoji: "🥪" },
  { id: 9, name: "Cake", category: "Food", price: 90, emoji: "🍰" },
  { id: 10, name: "Fasting Bread", category: "Food", price: 35, emoji: "🥖" },
];

const categories = ["All", "Coffee", "Tea", "Drinks", "Food"];

function POS() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [payment, setPayment] = useState("Cash");
  const [customer, setCustomer] = useState("");
  const [completedOrder, setCompletedOrder] = useState(null);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  const checkout = () => {
    if (!cart.length) {
      alert("Please add products to the cart first.");
      return;
    }

    try {
      const savedOrders = JSON.parse(localStorage.getItem("cafeOrders") || "[]");

      const newOrder = {
        id: `WC-${Date.now()}`,
        customerName: customer.trim() || "Walk-in Customer",
        phone: "",
        items: cart,
        orderType: "Dine In",
        paymentMethod: payment,
        subtotal,
        tax,
        total,
        status: "Completed",
        createdAt: new Date().toISOString(),
        source: "Admin POS",
      };

      localStorage.setItem("cafeOrders", JSON.stringify([...savedOrders, newOrder]));
      localStorage.setItem("lastCafeOrder", JSON.stringify(newOrder));

      setCompletedOrder(newOrder);
      setCart([]);
      setCustomer("");
      setPayment("Cash");
    } catch (error) {
      console.error("Order save failed:", error);
      alert("Unable to save order. Please try again.");
    }
  };

  const closeReceipt = () => setCompletedOrder(null);

  const printReceipt = () => {
    window.print();
  };

  return (
    <div className="pos-page">
      <header className="pos-header">
        <div>
          <p className="eyebrow">WORKNESH CAFE</p>
          <h1>Point of Sale</h1>
          <p className="welcome-subtitle">Select products and create a new customer order.</p>
        </div>
        <div className="pos-header-icon"><Coffee size={25} /></div>
      </header>

      <div className="pos-layout">
        <section className="pos-products panel">
          <div className="pos-search">
            <Search size={18} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." />
          </div>

          <div className="pos-categories">
            {categories.map((item) => (
              <button key={item} className={`pos-category ${category === item ? "selected" : ""}`} onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>

          <div className="pos-product-grid">
            {filteredProducts.map((product) => (
              <button className="pos-product-card" key={product.id} onClick={() => addToCart(product)}>
                <span className="product-emoji">{product.emoji}</span>
                <strong>{product.name}</strong>
                <span>{product.category}</span>
                <b>ETB {product.price}</b>
                <span className="add-product"><Plus size={15} /> Add to order</span>
              </button>
            ))}
          </div>
          {filteredProducts.length === 0 && <p className="empty-products">No products found.</p>}
        </section>

        <aside className="pos-cart panel">
          <div className="cart-heading">
            <div>
              <h2><ShoppingCart size={20} /> Current Order</h2>
              <p>{cart.reduce((sum, item) => sum + item.quantity, 0)} items</p>
            </div>
            <button className="clear-cart" onClick={() => setCart([])}>Clear</button>
          </div>

          <label className="pos-label">Customer Name</label>
          <input className="customer-input" value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Walk-in customer" />

          <div className="cart-items">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingCart size={35} />
                <h3>Your cart is empty</h3>
                <p>Select products to start an order.</p>
              </div>
            ) : cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-info">
                  <strong>{item.name}</strong>
                  <span>ETB {item.price} each</span>
                  <b>ETB {(item.price * item.quantity).toFixed(2)}</b>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => changeQuantity(item.id, -1)}><Minus size={14} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => changeQuantity(item.id, 1)}><Plus size={14} /></button>
                  <button className="remove-item" onClick={() => removeItem(item.id)}><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
          </div>

          <div className="payment-methods">
            <label className="pos-label">Payment Method</label>
            <div className="payment-options">
              <button className={payment === "Cash" ? "payment-active" : ""} onClick={() => setPayment("Cash")}><Banknote size={17} /> Cash</button>
              <button className={payment === "Card" ? "payment-active" : ""} onClick={() => setPayment("Card")}><CreditCard size={17} /> Card</button>
            </div>
          </div>

          <div className="cart-summary">
            <div><span>Subtotal</span><strong>ETB {subtotal.toFixed(2)}</strong></div>
            <div><span>Tax (15%)</span><strong>ETB {tax.toFixed(2)}</strong></div>
            <div className="cart-total"><span>Total</span><strong>ETB {total.toFixed(2)}</strong></div>
          </div>

          <button className="checkout-button" onClick={checkout} disabled={!cart.length}>
            <Receipt size={19} /> Complete Order
          </button>
          <p className="pos-demo-note">Orders are saved in this browser.</p>
        </aside>
      </div>

      {completedOrder && (
        <div className="receipt-overlay">
          <div className="receipt-modal">
            <div className="receipt-modal-header no-print">
              <h2><Receipt size={21} /> Order Receipt</h2>
              <button onClick={closeReceipt}><X size={20} /></button>
            </div>

            <div className="receipt-paper" id="printable-receipt">
              <div className="receipt-brand">
                <Coffee size={32} />
                <h1>WORKNESH CAFE</h1>
                <p>CAFE MANAGEMENT</p>
                <span>Thank you for visiting us!</span>
              </div>

              <div className="receipt-divider" />
              <div className="receipt-info">
                <p><span>Receipt ID</span><strong>{completedOrder.id}</strong></p>
                <p><span>Date</span><strong>{new Date(completedOrder.createdAt).toLocaleString()}</strong></p>
                <p><span>Customer</span><strong>{completedOrder.customerName}</strong></p>
                <p><span>Payment</span><strong>{completedOrder.paymentMethod}</strong></p>
              </div>

              <div className="receipt-divider" />
              <div className="receipt-items">
                <div className="receipt-table-head">
                  <span>Item</span><span>Qty</span><span>Price</span>
                </div>
                {completedOrder.items.map((item, index) => (
                  <div className="receipt-table-row" key={`${item.id}-${index}`}>
                    <span>{item.name}</span>
                    <span>{item.quantity}</span>
                    <span>{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="receipt-divider" />
              <div className="receipt-totals">
                <p><span>Subtotal</span><strong>ETB {completedOrder.subtotal.toFixed(2)}</strong></p>
                <p><span>Tax (15%)</span><strong>ETB {completedOrder.tax.toFixed(2)}</strong></p>
                <p className="receipt-grand-total"><span>TOTAL</span><strong>ETB {completedOrder.total.toFixed(2)}</strong></p>
              </div>

              <div className="receipt-divider" />
              <div className="receipt-footer">
                <strong>THANK YOU!</strong>
                <p>We appreciate your visit.</p>
                <span>WORKNESH CAFE</span>
              </div>
            </div>

            <div className="receipt-actions no-print">
              <button className="receipt-print-button" onClick={printReceipt}><Printer size={17} /> Print Receipt</button>
              <button className="receipt-close-button" onClick={closeReceipt}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default POS;
