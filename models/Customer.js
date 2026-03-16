import mongoose from "mongoose";

const CustomerSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    businessName: String,
    gstin: String,
    address: String,
    phone: String
  },
  { timestamps: true }
);

export default mongoose.model("Customer", CustomerSchema);
