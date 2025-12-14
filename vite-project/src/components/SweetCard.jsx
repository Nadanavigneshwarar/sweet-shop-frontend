export default function SweetCard({ sweet, onPurchase }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{sweet.name}</h3>
      <p>Price: ₹{sweet.price}</p>
      <p>Available Quantity: {sweet.quantity}</p>

      <button
        onClick={() => onPurchase(sweet.id)}
        disabled={sweet.quantity === 0}
      >
        {sweet.quantity === 0 ? "Out of Stock" : "Purchase"}
      </button>
    </div>
  );
}
