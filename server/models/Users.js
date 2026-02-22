const mongoose = require("mongoose");

const UsersSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,     // Prevent duplicate emails
  },
  password: {
    type: String,
    required: true,
  },
}, { timestamps: true });   // Adds createdAt & updatedAt

const UserModel = mongoose.model("User", UsersSchema);

module.exports = UserModel;