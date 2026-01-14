import { getDB } from "../../config/getDB.js";
const db = await getDB();
export const categoryCollections = await db.collection("categories");

const createCategory = async (name, slug, description) => {
  const exist = await categoryCollections.findOne({ slug });
  if (exist) {
    return "Category already exists";
  }
  const category = {
    name,
    slug,
    description,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  const result = categoryCollections.insertOne(category);
  return result;
};

const getAllCategory = async () => {
  const result = await categoryCollections.find({ isActive: true }).toArray();
  return result;
};

export const categoryServices = {
  createCategory,
  getAllCategory,
};
