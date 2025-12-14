import { useEffect, useState } from "react";
import api from "../service/api";

export default function Admin() {
  const [sweets, setSweets] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Load sweets
  const loadSweets = async () => {
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  useEffect(() => {
    loadSweets();
  }, []);

  // Add or Update sweet
  const handleSubmit = async () => {
    if (!name || !price || !quantity) {
      alert("All fields required");
      return;
    }

    if (editingId) {
      // UPDATE
      await api.put(`/sweets/${editingId}`, {
        name,
        price,
        quantity,
      });
    } else {
      // ADD
      await api.post("/sweets", {
        name,
        price,
        quantity,
      });
    }

    setName("");
    setPrice("");
    setQuantity("");
    setEditingId(null);
    loadSweets();
  };

  // Edit sweet
  const handleEdit = (sweet) => {
    setEditingId(sweet.id);
    setName(sweet.name);
    setPrice(sweet.price);
    setQuantity(sweet.quantity);
  };

  // Delete sweet
  const handleDelete = async (id) => {
    await api.delete(`/sweets/${id}`);
    loadSweets();
  };

  return (
    <div>
      <h2>Admin Panel</h2>

      <h3>{editingId ? "Update Sweet" : "Add Sweet"}</h3>

      <input
        placeholder="Sweet Name"
        value={name}
        onChange={e => setName(e.target.value)}
      /><br />

      <input
        placeholder="Price"
        type="number"
        value={price}
        onChange={e => setPrice(e.target.value)}
      /><br />

      <input
        placeholder="Quantity"
        type="number"
        value={quantity}
        onChange={e => setQuantity(e.target.value)}
      /><br />

      <button onClick={handleSubmit}>
        {editingId ? "Update" : "Add"}
      </button>

      <hr />

      <h3>All Sweets</h3>

      {sweets.map(sweet => (
        <div key={sweet.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <p><b>{sweet.name}</b></p>
          <p>Price: ₹{sweet.price}</p>
          <p>Quantity: {sweet.quantity}</p>

          <button onClick={() => handleEdit(sweet)}>Edit</button>
          <button onClick={() => handleDelete(sweet.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
