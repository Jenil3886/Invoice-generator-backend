import Product from "../models/Product.js";

export async function listProducts(req, res) {
  const products = await Product.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(products);
}

export async function createProduct(req, res) {
  const product = await Product.create({ ...req.body, userId: req.user.id });
  res.status(201).json(product);
}

export async function deleteProduct(req, res) {
  const { id } = req.params;
  await Product.deleteOne({ _id: id, userId: req.user.id });
  res.status(204).send();
}
