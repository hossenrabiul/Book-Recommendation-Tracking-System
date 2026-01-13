import { ObjectId } from "mongodb";
import { bookCollections } from "../book/book.service.js";

const addReview = async (id, payload) => {
  const filter = { _id: new ObjectId(id) };
  const book = await bookCollections.findOne(filter);
  if (!book) {
    throw new Error("No book found with this ID");
  }
  const updateBook = await bookCollections.updateOne(filter, {
    $push: {
      reviews: {
        user: payload.id,
        content : payload.content,
        rating: payload.rating,
        status: payload?.status || "pending",
        createdAt : new Date()
      },
    },
  });
  console.log(updateBook)
  return updateBook;
};
export const reviewServices = {
  addReview,
};
