import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

const getCartSummary = (items) => {
  return items.reduce(
    (summary, item) => {
      const price = item.productId?.price || 0;
      summary.totalQty += item.qty;
      summary.totalPrice += price * item.qty;
      return summary;
    },
    { totalQty: 0, totalPrice: 0 },
  );
};

const findUserCart = async (userId) => {
  const items = await Cart.find({ userId }).populate("productId").sort({ createdAt: -1 });
  return {
    items,
    ...getCartSummary(items),
  };
};

const cartController = {
  getCart: async (req, res) => {
    try {
      const data = await findUserCart(req.user._id);
      return res.status(200).json({ message: "Cart fetched", data });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  addToCart: async (req, res) => {
    try {
      const { productId, qty = 1 } = req.body;

      if (!productId) {
        return res.status(400).json({ message: "Product is required" });
      }

      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (product.stock < qty) {
        return res.status(400).json({ message: "Requested quantity is not available" });
      }

      const item = await Cart.findOne({ userId: req.user._id, productId });
      if (item) {
        item.qty += Number(qty);
        await item.save();
      } else {
        await Cart.create({ userId: req.user._id, productId, qty });
      }

      const data = await findUserCart(req.user._id);
      return res.status(200).json({ message: "Product added to cart", data });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  updateQuantity: async (req, res) => {
    try {
      const { qty } = req.body;

      if (!qty || Number(qty) < 1) {
        return res.status(400).json({ message: "Quantity must be at least 1" });
      }

      const item = await Cart.findOneAndUpdate(
        { _id: req.params.id, userId: req.user._id },
        { qty },
        { new: true, runValidators: true },
      );

      if (!item) {
        return res.status(404).json({ message: "Cart item not found" });
      }

      const data = await findUserCart(req.user._id);
      return res.status(200).json({ message: "Cart updated", data });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  removeFromCart: async (req, res) => {
    try {
      const item = await Cart.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
      if (!item) {
        return res.status(404).json({ message: "Cart item not found" });
      }

      const data = await findUserCart(req.user._id);
      return res.status(200).json({ message: "Product removed from cart", data });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  clearCart: async (req, res) => {
    try {
      await Cart.deleteMany({ userId: req.user._id });
      return res.status(200).json({ message: "Cart cleared", data: { items: [], totalQty: 0, totalPrice: 0 } });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },
};

export default cartController;
