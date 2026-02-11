const mongoose = require("mongoose");

const grocerySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    quantity: { type: String, required: true },
    expiryDate: { type: Date },
    month: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Grocery", grocerySchema);
