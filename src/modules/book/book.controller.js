import { bookServices } from "./book.service.js";

const createBook = async (req, res) => {
  try {
    const result = await bookServices.createBook(req.body);
    res.status(201).json({
      success: true,
      message: "Book was just created successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create book!",
      err: error,
    });
  }
};
const viewBooks = async (req, res) => {
  try {
    const result = await bookServices.viewBooks();
    res.status(200).json({
      success: true,
      message: "Book retrived successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrive book!",
      err: error.message,
    });
  }
};

const filterBooks = async (req, res) => {
  const title = req?.query?.title;
  const author = req?.query?.author;
  const genre = req?.query?.genre;
  const genreArray = genre.split(',').map((c) => c)

  try {
    const result = await bookServices.filterBooks(title, author, genreArray)
    res.status(200).json({
      success: true,
      message: "Book Retrived successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrive book!",
      err: error.message,
    });
  }
};
const updateBook = async (req, res) => {
  try {
    const result = await bookServices.updateBook(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: "Book Updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update book!",
      err: error.message,
    });
  }
};
const deleteBook = async (req, res) => {
  try {
    const result = await bookServices.deleteBook(req.params.id);
    res.status(200).json({
      success: true,
      message: "Book Deleted successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete book!",
      err: error.message,
    });
  }
};
export const bookController = {
  createBook,
  viewBooks,
  updateBook,
  deleteBook,
  filterBooks,
};
