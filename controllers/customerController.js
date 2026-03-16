import Customer from "../models/Customer.js";

export async function listCustomers(req, res) {
  const customers = await Customer.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(customers);
}

export async function createCustomer(req, res) {
  const customer = await Customer.create({ ...req.body, userId: req.user.id });
  res.status(201).json(customer);
}

export async function deleteCustomer(req, res) {
  const { id } = req.params;
  await Customer.deleteOne({ _id: id, userId: req.user.id });
  res.status(204).send();
}
