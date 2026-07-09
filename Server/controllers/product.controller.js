import Product from "../models/product.model.js";
import { getUploadedFilePath } from "../utils/uploadFile.js";

const productController = {
  create: async (req, res) => {
    try {
      const { name, price, description, category, stock } = req.body;
      const image = getUploadedFilePath(req.file) || req.body.image;

      if (!name || price === undefined || !description || !image) {
        return res.status(400).json({ message: "Name, price, description and image are required" });
      }

      const product = await Product.create({ name, price, description, image, category: category || null, stock });
      return res.status(201).json({ message: "Product created", product });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  getAllProduct: async (req, res) => {
    try {
      const { search = "", category = "" } = req.query;
      const filter = {
        name: { $regex: search, $options: "i" },
      };

      if (category) {
        filter.category = category;
      }

      const products = await Product.find(filter).populate("category").sort({ createdAt: -1 });
      return res.status(200).json({ message: "All products fetched", products });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  getProduct: async (req, res) => {
    try {
      const product = await Product.findById(req.params.id).populate("category");
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      return res.status(200).json({ message: "Product fetched", product });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  updateProduct: async (req, res) => {
    try {
      const update = { ...req.body };
      const uploadedImage = getUploadedFilePath(req.file);
      if (uploadedImage) {
        update.image = uploadedImage;
      }

      const product = await Product.findByIdAndUpdate(req.params.id, update, {
        new: true,
        runValidators: true,
      }).populate("category");

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      return res.status(200).json({ message: "Product updated", product });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  deleteProduct: async (req, res) => {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      return res.status(200).json({ message: "Product deleted", product });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },
};

export default productController;
