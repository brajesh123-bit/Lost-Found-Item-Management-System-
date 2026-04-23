const Item = require("../models/Item");

const addItem = async (req, res) => {
  try {
    const { itemName, description, type, location, date, contactInfo } = req.body;

    if (!itemName || !description || !type || !location || !date || !contactInfo) {
      return res.status(400).json({ message: "All item fields are required." });
    }

    const item = await Item.create({
      student: req.user._id,
      itemName,
      description,
      type,
      location,
      date,
      contactInfo
    });

    const populatedItem = await item.populate("student", "name email");

    res.status(201).json({
      message: "Item added successfully.",
      item: populatedItem
    });
  } catch (error) {
    res.status(500).json({ message: "Server error while adding item." });
  }
};

const getItems = async (req, res) => {
  try {
    const items = await Item.find()
      .populate("student", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching items." });
  }
};

const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate("student", "name email");

    if (!item) {
      return res.status(404).json({ message: "Item not found." });
    }

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching item." });
  }
};

const updateItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found." });
    }

    if (item.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can update only your own items." });
    }

    const fields = ["itemName", "description", "type", "location", "date", "contactInfo"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        item[field] = req.body[field];
      }
    });

    const updatedItem = await item.save();
    await updatedItem.populate("student", "name email");

    res.status(200).json({
      message: "Item updated successfully.",
      item: updatedItem
    });
  } catch (error) {
    res.status(500).json({ message: "Server error while updating item." });
  }
};

const deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found." });
    }

    if (item.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can delete only your own items." });
    }

    await item.deleteOne();
    res.status(200).json({ message: "Item deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Server error while deleting item." });
  }
};

const searchItems = async (req, res) => {
  try {
    const { name, category } = req.query;
    const query = {};

    if (name) {
      query.itemName = { $regex: name, $options: "i" };
    }

    if (category) {
      query.type = { $regex: category, $options: "i" };
    }

    const items = await Item.find(query)
      .populate("student", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error while searching items." });
  }
};

module.exports = {
  addItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
  searchItems
};

