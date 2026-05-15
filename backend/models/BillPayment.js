const mongoose = require("mongoose");

// for bill payments 

const billPaymentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    billType: {
      type: String,
      required: true,
      enum: ["ELECTRICITY", "WATER", "GAS", "DTH", "MOBILE_POSTPAID", "BROADBAND"],
    },
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      required: true,
      enum: ["PENDING", "SUCCESS", "FAILED"],
      default: "PENDING",
    },
    dueDate: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BillPayment", billPaymentSchema);
