const express = require("express");
const {
  addItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
  searchItems
} = require("../controllers/itemController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/search", searchItems);
router.get("/", getItems);
router.get("/:id", getItemById);
router.post("/", protect, addItem);
router.put("/:id", protect, updateItem);
router.delete("/:id", protect, deleteItem);

module.exports = router;

