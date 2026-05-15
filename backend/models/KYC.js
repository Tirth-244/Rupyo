const mongoose = require("mongoose");

/**
 * KYC Schema
 * Manages user identity verification (Aadhaar & PAN) to unlock higher transaction limits.
 */
const kycSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // 1-to-1 relationship with User
    },
    aadhaarNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 12,
      maxlength: 12,
    },
    panNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true, // Enforce standard uppercase PAN format
      minlength: 10,
      maxlength: 10,
    },
    status: {
      type: String,
      required: true,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("KYC", kycSchema);
