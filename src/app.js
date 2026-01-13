import express from "express";
import cors from "cors";

export const app = express();
app.use(express.json());
app.use(cors());

import { authRoute } from "./modules/auth/auth.routes.js";
import { config } from "./config/index.js";
import { initDB } from "./config/DB.js";
import { bookRoute } from "./modules/book/book.routes.js";
import { reviewRoute } from "./modules/review/review.routes.js";

const PORT = config.port;

// Connect to DB
initDB();

app.get("/", (req, res) => {
  res.send("Hey this is from server");
});

app.use("/auth", authRoute);
app.use("/book", bookRoute);
app.use("/review", reviewRoute);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
