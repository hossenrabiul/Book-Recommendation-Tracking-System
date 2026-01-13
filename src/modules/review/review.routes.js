import { Router } from "express";
import { reviewController } from "./review.controller.js";
import { auth } from "../../middleware/auth.js";

const route = Router()

route.post("/:id",auth(), reviewController.addReview)

export const reviewRoute = route