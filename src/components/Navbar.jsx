import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>Grocery Delivery</h1>
      <div>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/place-order">Place Order</Link>
        <Link to="/checkout">Checkout</Link>
        <Link to="/cart">Cart</Link>
      </div>
    </nav>
  );
}
