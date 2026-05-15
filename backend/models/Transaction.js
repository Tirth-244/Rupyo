const mongoose = require("mongoose");

//trasaction Details 

const transactionSchema = new mongoose.Schema(

  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 1,
    },

    type: {
      type: String,
      required: true,
      enum: ["WALLET_TRANSFER", "UPI", "BANK_TRANSFER", "MERCHANT_PAYMENT"],
    },

    status: {
      type: String,
      required: true,
      enum: ["PENDING", "SUCCESS", "FAILED", "REFUNDED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);
