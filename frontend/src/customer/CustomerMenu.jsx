
import { useState } from "react";
import {
  Coffee,
  Search,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import PaymentModal from "./PaymentModal";
import "./CustomerMenu.css";

const products = [
  {
    id: 1,
    name: "Macchiato",
    category: "Coffee",
    price: 120,
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=700",
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Coffee",
    price: 150,
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=700",
  },
  {
    id: 3,
    name: "Espresso",
    category: "Coffee",
    price: 80,
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=700",
  },
  {
    id: 4,
    name: "Latte",
    category: "Coffee",
    price: 140,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
  },
  {
    id: 5,
    name: "Black Tea",
    category: "Tea",
    price: 40,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=700",
  },
  {
    id: 6,
    name: "Milk Tea",
    category: "Tea",
    price: 60,
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=700",
  },
  {
    id: 7,
    name: "Fresh Juice",
    category: "Drinks",
    price: 100,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700",
  },
  {
    id: 8,
    name: "Soft Drink",
    category: "Drinks",
    price: 70,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700",
  },
  {
    id: 9,
    name: "Sandwich",
    category: "Food",
    price: 130,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
  },
  {
    id: 10,
    name: "Cake",
    category: "Food",
    price: 90,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
  },
  {
    id: 11,
    name: "Fasting Bread",
    category: "Food",
    price: 35,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700",
  },
  {
    id: 12,
    name: "Burger",
    category: "Food",
    price: 220,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
  },
];

function CustomerMenu() {
  const navigate = useNavigate();

  const [customer] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cafeCustomer")) || {};
    } catch {
      return {};
    }
  });

  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [orderType, setOrderType] = useState("Dine In");

  const categories = ["All", "Coffee", "Tea", "Drinks", "Food"];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);

      if (found) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Open payment modal
  const placeOrder = () => {
    if (!cart.length) {
      alert("Please add products to your cart.");
      return;
    }

    setShowPayment(true);
  };

  // Complete demo payment and save order
  const completeOrder = (paymentMethod) => {
    const isCash = paymentMethod === "Cash at Counter";

    const order = {
      id: `WC-${Date.now()}`,
      customerName: customer.name || "Guest",
      phone: customer.phone || "",
      items: cart,
      orderType,
      subtotal,
      tax,
      total,
      paymentMethod,
      paymentStatus: isCash ? "Pay at Counter" : "Paid (Demo)",
      paymentMode: "DEMO",
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const existingOrders = JSON.parse(
        localStorage.getItem("cafeOrders") || "[]"
      );

      localStorage.setItem(
        "cafeOrders",
        JSON.stringify([...existingOrders, order])
      );

      // Save latest order for Customer Receipt
      localStorage.setItem(
        "lastCafeOrder",
        JSON.stringify(order)
      );

      setCart([]);
      setShowCart(false);
      setShowPayment(false);

      alert(
        `Order placed successfully!\nOrder ID: ${order.id}\nPayment: ${paymentMethod}\nPayment Status: ${order.paymentStatus}\nTotal: ETB ${total.toFixed(2)}`
      );

      navigate("/customer/receipt");
    } catch (error) {
      console.error("Order saving error:", error);
      setShowPayment(false);
      alert("Unable to save your order. Please try again.");
    }
  };

  const logout = () => {
    localStorage.removeItem("cafeCustomer");
    navigate("/customer");
  };

  return (
    <div className="customer-menu-page">

      <header className="menu-navbar">
        <div className="menu-brand">
          <div className="menu-logo">
            <Coffee />
          </div>

          <div>
            <h2>WORKNESH</h2>
            <span>CAFE EXPERIENCE</span>
          </div>
        </div>

        <div className="menu-welcome">
          Welcome, <strong>{customer.name || "Guest"}</strong>
        </div>

        <div className="menu-nav-actions">

          <button
            className="my-orders-btn"
            onClick={() => navigate("/customer/orders")}
          >
            <ShoppingBag size={18} />
            My Orders
          </button>

          <button
            className="menu-cart-button"
            onClick={() => setShowCart(!showCart)}
          >
            <ShoppingBag size={19} />
            My Cart
            <span>{cartCount}</span>
          </button>

          <button
            className="menu-logout"
            onClick={logout}
            title="Exit"
          >
            <LogOut size={19} />
          </button>

        </div>
      </header>

      <main className="customer-menu-content">

        <section className="menu-hero-banner">
          <div>
            <span>FRESHLY MADE FOR YOU</span>
            <h1>Good food. Great mood.</h1>
            <p>
              Discover your favorite coffee, drinks and delicious meals.
            </p>
          </div>

          <div className="menu-hero-icon">☕</div>
        </section>

        <div className="menu-section-heading">
          <div>
            <span>OUR MENU</span>
            <h2>Explore Our Menu</h2>
          </div>

          <div className="menu-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search menu..."
            />
          </div>
        </div>

        <div className="menu-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="customer-product-grid">

          {filteredProducts.map((product) => (
            <article
              className="customer-product-card"
              key={product.id}
            >
              <div className="customer-product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <div className="customer-product-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>

                <div className="customer-product-bottom">
                  <strong>ETB {product.price}</strong>

                  <button onClick={() => addToCart(product)}>
                    <Plus size={17} />
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}

          {filteredProducts.length === 0 && (
            <p className="menu-empty">No products found.</p>
          )}

        </div>
      </main>

      {showCart && (
        <div
          className="customer-cart-overlay"
          onClick={() => setShowCart(false)}
        >
          <aside
            className="customer-cart-panel"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="customer-cart-header">
              <div>
                <span>YOUR SELECTION</span>
                <h2>My Cart ({cartCount})</h2>
              </div>

              <button onClick={() => setShowCart(false)}>
                ×
              </button>
            </div>

            <div className="customer-cart-items">
              {cart.length === 0 ? (
                <p className="menu-empty">Your cart is empty.</p>
              ) : (
                cart.map((item) => (
                  <div className="customer-cart-item" key={item.id}>

                    <div className="cart-item-emoji">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <span>ETB {item.price}</span>

                      <div className="cart-quantity">
                        <button
                          onClick={() => changeQuantity(item.id, -1)}
                        >
                          <Minus size={13} />
                        </button>

                        <strong>{item.quantity}</strong>

                        <button
                          onClick={() => changeQuantity(item.id, 1)}
                        >
                          <Plus size={13} />
                        </button>

                        <button
                          className="cart-remove"
                          onClick={() =>
                            setCart((items) =>
                              items.filter((i) => i.id !== item.id)
                            )
                          }
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <strong>
                      ETB {item.price * item.quantity}
                    </strong>

                  </div>
                ))
              )}
            </div>

            <div className="customer-cart-footer">

              <label>Order Type</label>

              <select
                value={orderType}
                onChange={(e) => setOrderType(e.target.value)}
              >
                <option>Dine In</option>
                <option>Takeaway</option>
                <option>Delivery</option>
              </select>

              <div className="cart-total-line">
                <span>Subtotal</span>
                <strong>ETB {subtotal.toFixed(2)}</strong>
              </div>

              <div className="cart-total-line">
                <span>Tax (15%)</span>
                <strong>ETB {tax.toFixed(2)}</strong>
              </div>

              <div className="cart-grand-total">
                <span>Total</span>
                <strong>ETB {total.toFixed(2)}</strong>
              </div>

              <button
                className="customer-checkout-button"
                onClick={placeOrder}
                disabled={!cart.length}
              >
                Continue to Payment
                <ArrowRight size={18} />
              </button>

            </div>
          </aside>
        </div>
      )}

      <PaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        onConfirm={completeOrder}
        total={total}
      />

    </div>
  );
}

export default CustomerMenu;
