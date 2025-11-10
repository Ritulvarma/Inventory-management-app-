import { useEffect, useState } from "react";
import API from "../services/Api";

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    price: "",
  });
  const [loading, setLoading] = useState(false);

  // Fetch items
  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await API.get("/inventory");
      setItems(res.data);
    } catch (err) {
      console.error("Error fetching items:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Add item
  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.quantity || !formData.price)
      return alert("Please fill all fields!");

    try {
      await API.post("/inventory", formData);
      setFormData({ name: "", category: "", quantity: "", price: "" });
      fetchItems();
    } catch (err) {
      console.error("Error adding item:", err);
    }
  };

  // Delete item
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      await API.delete(`/inventory/${id}`);
      fetchItems();
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  return (
    <div className="container">
      <h1>📦 Inventory Management System</h1>

      <form onSubmit={handleAddItem} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Item Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Category"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
        />
        <button type="submit">Add Item</button>
      </form>

      {loading ? (
        <p>Loading items...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.price}</td>
                  <td>
                    <button onClick={() => handleDelete(item._id)}>❌</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No items available</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
