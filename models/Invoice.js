import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema(
  {
    name: String,
    hsn: String,
    qty: Number,
    price: Number,
    total: Number
  },
  { _id: false }
);

const InvoiceSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    invoiceNumber: { type: String, required: true },
    invoiceDate: { type: String, required: true },
    paymentMethod: String,
    seller: {
      businessName: String,
      gstin: String,
      address: String,
      phone: String,
      email: String,
      state: String,
      logo: String
    },
    buyer: {
      buyerName: String,
      businessName: String,
      gstin: String,
      address: String,
      placeOfSupply: String
    },
    items: [ItemSchema],
    subtotal: Number,
    cgst: Number,
    sgst: Number,
    igst: Number,
    grandTotal: Number
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", InvoiceSchema);
