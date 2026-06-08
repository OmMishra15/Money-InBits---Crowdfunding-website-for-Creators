import mongoose from "mongoose";
import Razorpay from "razorpay";
const { Schema, model } = mongoose;

const UserSchema = new Schema({
  name: { type: String},
  email: { type: String, required: true },
  username: { type: String, required: true },
  profilepic: { type: String },
  coverpic: { type: String },
  razorpay_id: { type: String },
  razorpay_secret: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
