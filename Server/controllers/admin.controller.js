import bcrypt from "bcryptjs";
import Admin from "../models/admin.model.js";
import Cart from "../models/cart.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";

const defaultAdmin = {
  name: process.env.DEFAULT_ADMIN_NAME || "Admin",
  email: process.env.DEFAULT_ADMIN_EMAIL || "admin@example.com",
  password: process.env.DEFAULT_ADMIN_PASSWORD || "Admin@123",
};

const ensureDefaultAdmin = async () => {
  const admin = await Admin.findOne({ email: defaultAdmin.email });
  if (admin) {
    return admin;
  }

  const hashedPassword = await bcrypt.hash(defaultAdmin.password, 10);
  return Admin.create({
    name: defaultAdmin.name,
    email: defaultAdmin.email,
    password: hashedPassword,
    role: "admin",
  });
};

const setAuthCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const adminController = {
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      const admin = await ensureDefaultAdmin();
      if (email.toLowerCase() !== admin.email) {
        return res.status(401).json({ message: "Invalid admin credentials" });
      }

      const isValid = await bcrypt.compare(password, admin.password);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid admin credentials" });
      }

      const token = generateToken({ id: admin._id, role: "admin" });
      setAuthCookie(res, token);

      return res.status(200).json({
        message: "Admin login success",
        data: {
          token,
          user: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            role: "admin",
          },
        },
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  dashboard: async (req, res) => {
    try {
      const [totalUsers, totalProducts, totalOrders, cartItems, orders, recentOrders] = await Promise.all([
        User.countDocuments({}),
        Product.countDocuments({}),
        Order.countDocuments({}),
        Cart.find({}),
        Order.find({}),
        Order.find({}).sort({ createdAt: -1 }).limit(5).populate("userId", "name email"),
      ]);

      const totalRevenue = orders.reduce(
        (sum, order) => (order.status === "Cancelled" ? sum : sum + order.totalPrice),
        0,
      );
      const totalProductsInCarts = cartItems.reduce((sum, item) => sum + item.qty, 0);
      const totalOrderedProducts = orders.reduce((sum, order) => sum + order.totalQty, 0);

      return res.status(200).json({
        message: "Dashboard fetched",
        data: {
          totalUsers,
          totalProducts,
          totalOrders,
          totalRevenue,
          totalProductsInCarts,
          totalOrderedProducts,
          recentOrders,
        },
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },
};

export default adminController;
