const mongoose = require("mongoose");

// for cards details 

const cardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    cardType: {
      type: String,
      required: true,
      enum: ["DEBIT", "CREDIT"],
      uppercase: true,
    },
    last4Digits: {
      type: String,
      required: true,
      minlength: 4,
      maxlength: 4,
    },
    expiryDate: {
      type: String,
      required: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Card", cardSchema);
