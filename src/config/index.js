import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.join(process.cwd(), ".env") });

export const config = {
    port : process.env.PORT,
    mongo_uri : process.env.MONGO_URI,
    secret : process.env.JWT_SECRET_KEY,
}