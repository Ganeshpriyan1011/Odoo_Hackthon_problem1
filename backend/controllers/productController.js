const Product = require('../models/Product');

// Create Product
const createProduct = async (req, res) => {
  const { title, description, category, price } = req.body;
  const product = new Product({
    title,
    description,
    category,
    price,
    user: req.user._id,
  });
  const created = await product.save();
  res.status(201).json(created);
};

// Get All Products
const getProducts = async (req, res) => {
  const { keyword, category } = req.query;
  let query = {};

  if (keyword) query.title = { $regex: keyword, $options: 'i' };
  if (category) query.category = category;

  const products = await Product.find(query);
  res.json(products);
};

// Get Single Product
const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) res.json(product);
  else res.status(404).json({ message: 'Product not found' });
};

// Update Product
const updateProduct = async (req, res) => {
  const { title, description, category, price } = req.body;
  const product = await Product.findById(req.params.id);

  if (product && product.user.toString() === req.user._id.toString()) {
    product.title = title || product.title;
    product.description = description || product.description;
    product.category = category || product.category;
    product.price = price || product.price;

    const updated = await product.save();
    res.json(updated);
  } else {
    res.status(401).json({ message: 'Not authorized or product not found' });
  }
};

// Delete Product
const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product && product.user.toString() === req.user._id.toString()) {
    await product.deleteOne();
    res.json({ message: 'Product deleted' });
  } else {
    res.status(401).json({ message: 'Not authorized or product not found' });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
