const mongoose = require("mongoose");
const userSchema = mongoose.Schema(
  {
    uname: {
      type: String,
      unique: true,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: false,
    },
    password: {
      type: String,
      unique: true,
      required: false,
    },
    age: {
      type: Number,
      required: false,
    },
  },
  { timestamps: true },
);

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;