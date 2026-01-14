import { ObjectId } from "mongodb";
import { getDB } from "../../config/getDB.js";

const db = await getDB();
export const bookCollections = await db.collection("books");

const createBook = async (payload) => {
  const bookInfo = {
    ...payload,
    createdAt: new Date(),
    shavedCount: 0,
  };
  const result = await bookCollections.insertOne(bookInfo);
  return result;
};

const viewBooks = async () => {
  return await bookCollections.find().toArray();
};

const filterBooks = async (title, author, genre) => {
  let queryResult = [];
  if (title) {
    const result = await bookCollections
      .find({
        title: { $regex: title, $options: "i" },
      })
      .toArray();
    if (result) {
      queryResult.push(result);
    }
  }
  if (author) {
    const result = await bookCollections
      .find({
        author: { $regex: author, $options: "i" },
      })
      .toArray();
    if (result) {
      queryResult.push(result);
    }
  }
   if (genre) {
    const result = await bookCollections
      .find({
        genre: { $in: genre}
      })
      .toArray();
    if (result) {
      queryResult.push(result);
    }
  }
  return queryResult;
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
  filterBooks,
};
