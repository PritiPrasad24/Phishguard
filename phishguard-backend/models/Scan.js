const mongoose = require("mongoose");

const scanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["url", "message"], required: true },
    input: { type: String, required: true },
    riskScore: { type: Number, required: true },
    riskLevel: { type: String, required: true },
    reasons: [String],
    explanation: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Scan", scanSchema);