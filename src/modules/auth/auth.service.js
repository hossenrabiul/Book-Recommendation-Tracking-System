import { getDB } from "../../config/getDB.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import { config } from "../../config/index.js";

// Database
const db = await getDB();
export const userCollection = await db.collection("users");

const signUp = async (payload) => {
  const query = { email: payload.email };
  const existUser = await userCollection.findOne(query);
  const pass = payload.password;
  const hashPass = await bcrypt.hash(pass, 10);
  const user = {
    name: payload.name,
    email: payload.email,
    photo: payload.photo,
    password: hashPass,
  };
  console.log(user);
  if (existUser) {
    return "User already exist!";
  } else {
    const data = await userCollection.insertOne(user);
    return data;
  }
};

const signIn = async (email, password) => {
  const query = { email: email };
  const user = await userCollection.findOne(query);
 
  if (user) {
    const matchPass = await bcrypt.compare(password, user.password);
    if (!matchPass) {
      throw new Error("Please provide valid credentials!");
    } else {
        const payload = {
            id : user._id,
            name : user.name,
            email : user.email,
            role : user?.role
        }
        const secret = config.secret;
        const token = jwt.sign(payload, secret, {expiresIn : '7d'})
        return {user, token}
    }
  } else {
    throw new Error("Please provide valid credentials!");
  }
};


export const authServices = {
  signUp,
  signIn,
};
