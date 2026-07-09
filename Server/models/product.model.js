import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "category", default: null },
    stock: { type: Number, default: 0, min: 0 },
  },
  {
    timestamps: true,
  },
);

const Product = mongoose.model("product", productSchema);

export default Product;
