import { useState, useEffect } from "react";
import api from "../api";

export default function PlaceOrder() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState({ name: "", address: "" });
  const [loading, setLoading] = useState(false);

  // Fetch products from backend
  useEffect(() => {
    api.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  // Add product to cart
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((p) => p.id === product.id);
      if (exist) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Place order
  const placeOrder = () => {
    if (!customer.name || !customer.address) {
      alert("Please enter your name and address");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    setLoading(true);
    api.post("/orders", {
      customer_name: customer.name,
      address: customer.address,
      items: cart,
      total,
    })
      .then((res) => {
        alert("Order placed successfully!");
        setCart([]);
        setCustomer({ name: "", address: "" });
      })
      .catch((err) => {
        console.error("Order error:", err.response?.data || err.message);
        alert("Failed to place order. Check console.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="order-page">
      <h1>Place Order</h1>

      <h2>Products</h2>
      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image_url} alt={p.name} />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button type="button" onClick={() => addToCart(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <h2>Your Cart</h2>
      {cart.length === 0 && <p>Cart is empty</p>}
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <p>
            {item.name} x {item.qty} = ₹{item.qty * item.price}
          </p>
          <button type="button" onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h2>Customer Details</h2>
      <input
        type="text"
        placeholder="Name"
        value={customer.name}
        onChange={(e) =>
          setCustomer({ ...customer, name: e.target.value })
        }
      />
      <input
        type="text"
        placeholder="Address"
        value={customer.address}
        onChange={(e) =>
          setCustomer({ ...customer, address: e.target.value })
        }
      />

      <button
        type="button"
        onClick={placeOrder}
        disabled={loading || !cart.length}
      >
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
}
