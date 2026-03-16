import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    hsn: String,
    price: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Product", ProductSchema);
