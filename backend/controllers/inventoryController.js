import Item from "../models/Item.js";

// ✅ Get all items
export const getItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Add new item
export const addItem = async (req, res) => {
  try {
    const { name, category, quantity, price } = req.body;

    // Validation
    if (!name || !category || !quantity || !price) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newItem = new Item({ name, category, quantity, price });
    await newItem.save();

    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ message: "Error adding item", error: err.message });
  }
};

// ✅ Update item
export const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedItem = await Item.findByIdAndUpdate(id, req.body, { new: true });
    res.json(updatedItem);
  } catch (err) {
    res.status(500).json({ message: "Error updating item" });
  }
};

// ✅ Delete item
export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    await Item.findByIdAndDelete(id);
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting item" });
  }
};
