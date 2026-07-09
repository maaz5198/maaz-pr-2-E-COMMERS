import Category from "../models/category.model.js";

const categoryController = {
  createCategory: async (req, res) => {
    try {
      console.log(req.body);
      const { name, image } = req.body;
      const data = await Category.insertOne(req.body);
      return res
        .status(200)
        .json({ message: "Category Created...", id: data.id });
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: error.message });
    }
  },

  getAllCategory: async (req, res) => {
    try {
      const categories = await Category.find({});
      return res
        .status(200)
        .json({ message: "All Category Featched...", categories });
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: error.message });
    }
  },

  getCategory: async (req, res) => {
    try {
      const { id } = req.params;
      const category = await Category.findById(id);
      return res
        .status(200)
        .json({ message: "All Category Featched...", category });
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: error.message });
    }
  },

  updateCategory: async (req, res) => {
    try {
      const { id } = req.params;
      const category = await Category.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      return res.status(200).json({ message: "Category Updated...", category });
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: error.message });
    }
  },

  deleteCategory: async (req, res) => {
    try {
      const { id } = req.params;
      const category = await Category.findByIdAndDelete(id, req.body, {
        new: true,
      });
      return res.status(200).json({ message: "Category Deleted...", category });
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: error.message });
    }
  },
};

export default categoryController;
