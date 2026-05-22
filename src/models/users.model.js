const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
      lowercase: true,
      match: [
        /^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/gm,
        "Invalid email address",
      ],
    },

    name: {
      type: String,
      required: [true, "name is required"],
    },

    password: {
      type: String,
      required: [true, "password is required"],
      minlength: [6, "Password must contain minimum 6 characters"],
      select: false,
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  const hash = await bcrypt.hash(this.password, 10);
  this.password = hash;

});

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;