import mongoose from "mongoose";

const SettingsSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    businessName: String,
    gstin: String,
    address: String,
    phone: String,
    email: String,
    state: String,
    logo: String
  },
  { timestamps: true }
);

export default mongoose.model("Settings", SettingsSchema);
