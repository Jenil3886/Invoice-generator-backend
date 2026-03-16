import Invoice from "../models/Invoice.js";
import { calculateTotals } from "../utils/gst.js";

export async function listInvoices(req, res) {
  const invoices = await Invoice.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(invoices);
}

export async function createInvoice(req, res) {
  const data = req.body;
  const items = (data.items || []).map((item) => ({
    ...item,
    total: Number(item.qty || 0) * Number(item.price || 0)
  }));
  const totals = calculateTotals(items, data.seller?.state, data.buyer?.placeOfSupply);

  const invoice = await Invoice.create({
    ...data,
    items,
    ...totals,
    userId: req.user.id
  });

  res.status(201).json(invoice);
}

export async function deleteInvoice(req, res) {
  const { id } = req.params;
  await Invoice.deleteOne({ _id: id, userId: req.user.id });
  res.status(204).send();
}

export async function getInvoice(req, res) {
  const { id } = req.params;
  const invoice = await Invoice.findOne({ _id: id, userId: req.user.id });
  if (!invoice) {
    return res.status(404).json({ message: "Invoice not found" });
  }
  res.json(invoice);
}
