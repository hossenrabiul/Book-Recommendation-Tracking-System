import { ObjectId } from "mongodb";
import { getDB } from "../../config/getDB.js";

const db = await getDB();
const bookCollections = await db.collection("books");

const createBook = async (payload) => {
  const result = await bookCollections.insertOne(payload);
  return result;
};
const viewBooks = async () => {
  return await bookCollections.find().toArray();
};

const updateBook = async (id, payload) => {
  const filter = { _id: new ObjectId(id) };
  const book = await bookCollections.findOne(filter);
  if (!book) {
    throw new Error("No book found with this ID");
  }
  const doc = {
    $set: {
      title: payload?.title,
      author: payload?.author,
      description: payload?.description,
      genre: payload?.genre,
      "cover-photo": payload["cover-photo"],
    },
  };
  const result = await bookCollections.updateOne(filter, doc);
  return result;
};

const deleteBook = async (id) => {
  const filter = { _id: new ObjectId(id) };
  const book = await bookCollections.findOne(filter);
  if (!book) {
    throw new Error("No book found with this ID");
  }
  const result = await bookCollections.deleteOne(filter);
  return result;
};

export const bookServices = {
  createBook,
  viewBooks,
  updateBook,
  deleteBook,
};
