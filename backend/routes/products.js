const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const protect = require("../middleware/authMiddleware");

// Create product
router.post("/", protect, async (req, res) => {
  try {
    const product = await Product.create({ ...req.body, user: req.user._id });
    res.json(product);
  } catch {
    res.status(500).json({ message: "Failed to add product" });
  }
});

// Get all products (feed)
router.get("/", async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

// Get my products
router.get("/my", protect, async (req, res) => {
  const products = await Product.find({ user: req.user._id });
  res.json(products);
});

// Get single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch {
    res.status(404).json({ message: "Product not found" });
  }
});

// Delete product
router.delete("/:id", protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Not found" });
    if (product.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: "Unauthorized" });
    await product.remove();
    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ message: "Failed to delete" });
  }
});
