import { authServices } from "./auth.service";

const signUp = async (req, res) => {
  try {
    const result = await authServices.signUp(req.body);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to signup",
      err: error,
    });
  }
};

const signIn = async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await authServices.signIn(email, password);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to signup",
      err: error,
    });
  }
};

export const authController = {
  signUp,
  signIn,
};
