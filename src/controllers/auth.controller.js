const userModel = require("../models/users.model");
const jwt = require("jsonwebtoken");

async function userRegisterController(req, res) {
  try {
    const { email, password, name } = req.body;

    // Check user already exists
    const isExist = await userModel.findOne({
      email: email,
    });

    if (isExist) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // Create user
    const user = await userModel.create({
      email,
      password,
      name,
    });

    // Generate token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "3d" }
    );

    // Set cookie
    res.cookie("token", token);

    // Send response
    return res.status(201).json({
      success: true,
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
      },
      token,
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      message: "Server Error",
      error: err.message,
    });
  }
}

module.exports = {
  userRegisterController,
};