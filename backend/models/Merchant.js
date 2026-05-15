const mongoose = require("mongoose");
 
//merchant Pay 

const merchantSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    businessName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["RETAIL", "FOOD", "ENTERTAINMENT", "TRAVEL", "MEDICAL", "OTHER"],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Merchant", merchantSchema);
