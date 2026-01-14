import { Router } from "express";

import { categoryController } from "./categori.controller.js";
import { auth } from "../../middleware/auth.js";

const route = Router();
route.get("/", auth(), categoryController.getAllCategory);
route.post("/", auth(), categoryController.createCategory);

export const categoryRoute = route;
