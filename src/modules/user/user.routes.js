import { Router } from "express";
import { userController } from "./user.controller.js";
import { auth } from "../../middleware/auth.js";

const route = Router();
route.get("/",auth(), userController.getAllUser);
route.put("/:id",auth(), userController.updateUser);

export const userRoute = route;
