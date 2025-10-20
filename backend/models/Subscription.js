// backend/models/Subscription.js
const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  price: { type: Number, default: 0 },
  renewDate: { type: String, default: "" },
  category: { type: String, default: "" },
  notes: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model("Subscription", subscriptionSchema);
