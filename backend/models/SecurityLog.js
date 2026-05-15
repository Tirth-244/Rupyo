const mongoose = require("mongoose");

// Stores user security activity like login, logout, password/PIN changes, 
// failed login attempts, device, IP, and location history.
const securityLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    activity: {
      type: String,
      required: true,
      enum: ["LOGIN", "LOGOUT", "PASSWORD_CHANGE", "PIN_CHANGE", "FAILED_LOGIN"],
    },
    ipAddress: {
      type: String,
      trim: true,
    },
    device: {
      type: String,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SecurityLog", securityLogSchema);
