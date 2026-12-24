import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import productModel from "../models/productModel.js";

const uploadsDirectory = fileURLToPath(new URL("../uploads/", import.meta.url));


const removeUploadedFile = async (file) => {
  if (process.env.VERCEL || !file?.path) return;
  try {
    await fs.unlink(file.path);
  } catch (err) {
    console.error("Failed to remove incomplete product upload:", err);
  }
};

const addProduct = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "Please choose a product image." });
  }

  const price = Number(req.body.price);
  if (
    !req.body.name?.trim() ||
    !req.body.description?.trim() ||
    !req.body.category?.trim() ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    await removeUploadedFile(req.file);
    return res.status(400).json({ success: false, message: "Please enter valid product details." });
  }

  try {
    const product = await productModel.create({
      name: req.body.name.trim(),
      description: req.body.description.trim(),
      price,
      category: req.body.category.trim(),
      image: req.file.filename || `${Date.now()}-${path.basename(req.file.originalname)}`,
    });

    return res.status(201).json({ success: true, data: product, message: "Product added successfully." });
  } catch (err) {
    console.error("Failed to add product:", err);
    await removeUploadedFile(req.file);
    return res.status(500).json({ success: false, message: "Unable to add the product. Please try again." });
  }
};

const listProducts = async (_req, res) => {
  try {
    const products = await productModel.find({});
    return res.json({ success: true, data: products });
  } catch (err) {
    console.error("Failed to load products:", err);
    return res.status(500).json({ success: false, message: "Unable to load products. Please try again." });
  }
};

const removeProduct = async (req, res) => {
  try {
    const product = await productModel.findByIdAndDelete(req.body.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    if (!process.env.VERCEL && product.image) {
      const filename = path.basename(product.image);
      if (filename === product.image) {
        try {
          await fs.unlink(path.join(uploadsDirectory, filename));
        } catch (err) {
          if (err.code !== "ENOENT") {
            console.error("Failed to remove product image:", err);
          }
        }
      }
    }

    return res.json({ success: true, message: "Product removed successfully." });
  } catch (err) {
    console.error("Failed to remove product:", err);
    return res.status(500).json({ success: false, message: "Unable to remove the product. Please try again." });
  }
};

export { addProduct, listProducts, removeProduct };