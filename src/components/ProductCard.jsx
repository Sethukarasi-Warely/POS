export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image_url} alt={product.name} />
      <h2>{product.name}</h2>
      <p>₹{product.price}</p>
    </div>
  );
}
