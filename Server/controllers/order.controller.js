import Cart from "../models/cart.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";

const orderController = {
  placeOrder: async (req, res) => {
    try {
      const { shippingAddress } = req.body;

      if (
        !shippingAddress?.fullName ||
        !shippingAddress?.phone ||
        !shippingAddress?.address ||
        !shippingAddress?.city ||
        !shippingAddress?.postalCode
      ) {
        return res.status(400).json({ message: "Complete shipping address is required" });
      }

      const cartItems = await Cart.find({ userId: req.user._id }).populate("productId");
      if (!cartItems.length) {
        return res.status(400).json({ message: "Cart is empty" });
      }

      for (const item of cartItems) {
        if (!item.productId || item.productId.stock < item.qty) {
          return res.status(400).json({ message: `${item.productId?.name || "Product"} is out of stock` });
        }
      }

      const items = cartItems.map((item) => ({
        productId: item.productId._id,
        name: item.productId.name,
        image: item.productId.image,
        price: item.productId.price,
        qty: item.qty,
      }));

      const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
      const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

      const order = await Order.create({
        userId: req.user._id,
        items,
        totalQty,
        totalPrice,
        shippingAddress,
      });

      for (const item of cartItems) {
        await Product.findByIdAndUpdate(item.productId._id, { $inc: { stock: -item.qty } });
      }

      await Cart.deleteMany({ userId: req.user._id });

      return res.status(201).json({ message: "Order placed successfully", order });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  myOrders: async (req, res) => {
    try {
      const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
      return res.status(200).json({ message: "Orders fetched", orders });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  getOrder: async (req, res) => {
    try {
      const filter = { _id: req.params.id };
      if (req.user.role !== "admin") {
        filter.userId = req.user._id;
      }

      const order = await Order.findOne(filter).populate("userId", "name email");
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      return res.status(200).json({ message: "Order fetched", order });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  allOrders: async (req, res) => {
    try {
      const orders = await Order.find({}).populate("userId", "name email").sort({ createdAt: -1 });
      return res.status(200).json({ message: "Orders fetched", orders });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  updateStatus: async (req, res) => {
    try {
      const { status } = req.body;
      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true },
      ).populate("userId", "name email");

      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      return res.status(200).json({ message: "Order status updated", order });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },
};

export default orderController;
