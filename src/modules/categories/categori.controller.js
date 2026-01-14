import { categoryServices } from "./category.service.js";

const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Category name required" });
    }
    const slug = name.toLowerCase();
    const result = await categoryServices.createCategory(
      name,
      slug,
      description
    );
    res.status(200).json({
      success: true,
      message: "Category created successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create category",
      err: error.message,
    });
  }
};

const getAllCategory = async (req, res) => {
  try {
    const result = await categoryServices.getAllCategory()
    res.status(200).json({
      success: true,
      message: "Category retrived successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrive category",
      err: error.message,
    });
  }
};
export const categoryController = {
  createCategory,
  getAllCategory,
};
