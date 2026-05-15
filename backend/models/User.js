const mongoose = require("mongoose");

// User Details Schema : 

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    mobileNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 10,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    
    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    isactive : {
        type: Boolean,
        enum:[true,false],
        default : true
    },

    isKYCVerified: {
      type: Boolean,
      enum : [true,false],
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
