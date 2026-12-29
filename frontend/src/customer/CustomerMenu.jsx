
import { useMemo, useState } from "react";
import {
  Coffee,
  Search,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Utensils,
  Truck,
  Store,
  X,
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
    image:
      "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=700",
    description: "Rich Ethiopian macchiato",
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Coffee",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?w=700",
    description: "Espresso with steamed milk",
  },
  {
    id: 3,
    name: "Espresso",
    category: "Coffee",
    price: 80,
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=700",
    description: "Strong and classic espresso",
  },
  {
    id: 4,
    name: "Latte",
    category: "Coffee",
    price: 140,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
    description: "Smooth coffee with milk",
  },
  {
    id: 5,
    name: "Black Tea",
    category: "Tea",
    price: 40,
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=700",
    description: "Traditional black tea",
  },
  {
    id: 6,
    name: "Milk Tea",
    category: "Tea",
    price: 60,
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=700",
    description: "Fresh tea with milk",
  },
  {
    id: 7,
    name: "Fresh Juice",
    category: "Drinks",
    price: 100,
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700",
    description: "Fresh seasonal fruit juice",
  },
  {
    id: 8,
    name: "Soft Drink",
    category: "Drinks",
    price: 70,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700",
    description: "Cold refreshing drink",
  },
  {
    id: 9,
    name: "Sandwich",
    category: "Food",
    price: 130,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
    description: "Fresh sandwich",
  },
  {
    id: 10,
    name: "Cake",
    category: "Food",
    price: 90,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
    description: "Fresh delicious cake",
  },
  {
    id: 11,
    name: "Fasting Bread",
    category: "Food",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700",
    description: "Freshly baked bread",
  },
  {
    id: 12,
    name: "Burger",
    category: "Food",
    price: 220,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
    description: "Fresh cafe burger",
  },
];

const categories = ["All", "Coffee", "Tea", "Drinks", "Food"];

function CustomerMenu() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [orderType, setOrderType] = useState("Dine In");

  const [customer] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cafeCustomer")) || {};
    } catch {
      return {};
    }
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty. Please add products first.");
      return;
    }

    setShowCart(false);
    setShowPayment(true);
  };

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
      const savedOrders = JSON.parse(
        localStorage.getItem("cafeOrders") || "[]"
      );

      const updatedOrders = [...savedOrders, order];

      localStorage.setItem(
        "cafeOrders",
        JSON.stringify(updatedOrders)
      );

      localStorage.setItem(
        "lastCafeOrder",
        JSON.stringify(order)
      );
    } catch (error) {
      console.error("Could not save order:", error);
      alert("Unable to save your order. Please try again.");
      return;
    }

    setCart([]);
    setShowPayment(false);

    navigate("/customer/receipt");
  };

  return (
    <div className="customer-menu-page">
      <div className="customer-menu-content">

        {/* MENU HEADER */}
        <div className="menu-heading">
          <div>
            <span className="menu-eyebrow">
              NOVA CAFE
            </span>

            <h1>Explore Our Menu</h1>

            <p>
              Discover your favorite coffee, drinks and delicious food.
            </p>
          </div>

          <button
            className="menu-cart-button"
            onClick={() => setShowCart(true)}
          >
            <ShoppingBag size={19} />
            My Cart
            <span>{cartCount}</span>
          </button>
        </div>

        {/* SEARCH */}
        <div className="menu-search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search coffee, food and drinks..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {/* CATEGORIES */}
        <div className="menu-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}
        <div className="menu-products-grid">
          {filteredProducts.map((product) => {
            const cartItem = cart.find(
              (item) => item.id === product.id
            );

            return (
              <div className="menu-product-card" key={product.id}>
                <div className="menu-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <span className="product-category">
                    {product.category}
                  </span>
                </div>

                <div className="menu-product-info">
                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <div className="menu-product-bottom">
                    <strong>
                      ETB {product.price}
                    </strong>

                    <button
                      className="add-to-cart-btn"
                      onClick={() => addToCart(product)}
                    >
                      <Plus size={17} />
                      {cartItem ? "Add More" : "Add"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="menu-empty-state">
            <Coffee size={42} />
            <h3>No products found</h3>
            <p>Try another search or category.</p>
          </div>
        )}

        {/* CART OVERLAY */}
        {showCart && (
          <div
            className="cart-overlay"
            onClick={() => setShowCart(false)}
          >
            <div
              className="customer-cart-panel"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="cart-header">
                <div>
                  <h2>Your Cart</h2>
                  <p>{cartCount} items selected</p>
                </div>

                <button
                  className="cart-close-btn"
                  onClick={() => setShowCart(false)}
                >
                  <X size={22} />
                </button>
              </div>

              {/* ORDER TYPE */}
              <div className="order-type-section">
                <h3>Order Type</h3>

                <div className="order-type-options">
                  <button
                    className={
                      orderType === "Dine In"
                        ? "order-type-btn selected"
                        : "order-type-btn"
                    }
                    onClick={() => setOrderType("Dine In")}
                  >
                    <Utensils size={17} />
                    Dine In
                  </button>

                  <button
                    className={
                      orderType === "Takeaway"
                        ? "order-type-btn selected"
                        : "order-type-btn"
                    }
                    onClick={() => setOrderType("Takeaway")}
                  >
                    <Store size={17} />
                    Takeaway
                  </button>

                  <button
                    className={
                      orderType === "Delivery"
                        ? "order-type-btn selected"
                        : "order-type-btn"
                    }
                    onClick={() => setOrderType("Delivery")}
                  >
                    <Truck size={17} />
                    Delivery
                  </button>
                </div>
              </div>

              {/* CART ITEMS */}
              <div className="cart-items-list">
                {cart.length === 0 ? (
                  <div className="cart-empty">
                    <ShoppingBag size={42} />
                    <h3>Your cart is empty</h3>
                    <p>Add products from the menu.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item-image"
                      />

                      <div className="cart-item-details">
                        <h4>{item.name}</h4>

                        <p>ETB {item.price}</p>

                        <div className="cart-quantity-controls">
                          <button
                            onClick={() =>
                              decreaseQuantity(item.id)
                            }
                          >
                            <Minus size={14} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              increaseQuantity(item.id)
                            }
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="cart-item-right">
                        <strong>
                          ETB {item.price * item.quantity}
                        </strong>

                        <button
                          className="remove-cart-item"
                          onClick={() =>
                            removeFromCart(item.id)
                          }
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* TOTALS */}
              <div className="cart-summary">
                <div>
                  <span>Subtotal</span>
                  <strong>ETB {subtotal.toFixed(2)}</strong>
                </div>

                <div>
                  <span>Tax (15%)</span>
                  <strong>ETB {tax.toFixed(2)}</strong>
                </div>

                <div className="cart-total">
                  <span>Total</span>
                  <strong>ETB {total.toFixed(2)}</strong>
                </div>

                <button
                  className="checkout-btn"
                  onClick={placeOrder}
                  disabled={cart.length === 0}
                >
                  Continue to Payment
                  <ArrowRight size={18} />
                </button>

                <button
                  className="continue-shopping-btn"
                  onClick={() => setShowCart(false)}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PAYMENT MODAL */}
        <PaymentModal
          isOpen={showPayment}
          onClose={() => setShowPayment(false)}
          onConfirm={completeOrder}
          total={total}
        />

      </div>
    </div>
  );
}

export default CustomerMenu;
