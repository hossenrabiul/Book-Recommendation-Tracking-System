import { Router } from "express";
import { bookController } from "./book.controller.js";
import { auth } from "../../middleware/auth.js";

const route = Router();
route.get("/", bookController.viewBooks);
route.get("/query", bookController.filterBooks)
route.patch("/:id", auth(), bookController.updateBook);
route.post("/", auth(), bookController.createBook);
route.delete("/:id", bookController.deleteBook)
export const bookRoute = route;
