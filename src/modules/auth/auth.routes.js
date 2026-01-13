import { Router } from "express";
import { authController } from "../auth/auth.controller.js";

const route = Router();

route.post('/signup', authController.signUp);
route.post('/signin', authController.signIn);

export const authRoute = route