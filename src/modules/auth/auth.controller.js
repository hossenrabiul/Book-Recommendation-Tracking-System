import { authServices } from "./auth.service.js";

const signUp = async (req, res) => {
  try {
    const { name, email, photo, password } = req.body;
    // validate all required field
    if (!name || !email || !photo || !password) {
      return res.status(400).json({
        message: "Name, Email, Photo and Password are required",
      });
    }
    // validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }
    // validate password
    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long",
      });
    }
    const result = await authServices.signUp(req.body);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to signup",
      err: error,
    });
  }
};

const signIn = async (req, res) => {
  
  try {
    const { email, password } = req.body;
    // validate all required field
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and Password are required",
      });
    }
    const result = await authServices.signIn(email, password);
    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to signin",
      err: error,
    });
  }
};

export const authController = {
  signUp,
  signIn,
};
