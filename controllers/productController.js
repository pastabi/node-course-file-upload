const ProductSchema = require("../models/Product");
const { StatusCodes } = require("http-status-codes");

// to change file upload library to multer
// to check count of all products before creation to now allow uploading more than 100 products (to now run out of space)
// to change frontend to dispay this message
// to transfer file storage to server (easier to manage)
// to add logic, that deletes files when they was not used after addition:
// (user add files -> user press create product -> before broduct creation check for unused files and delete them -> create product)

const createProduct = async (req, res) => {
  const product = await ProductSchema.create(req.body);
  res.status(StatusCodes.CREATED).json({ product });
};

const getAllProducts = async (req, res) => {
  const products = await ProductSchema.find({});
  res.status(StatusCodes.OK).json({ products });
};

module.exports = { createProduct, getAllProducts };
