import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";

const buildAuthResponse = (user, role = user.role) => {
  const token = generateToken({ id: user._id, role });
  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role,
    },
  };
};

const setAuthCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const userController = {
  register: async (req, res) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ message: "Name, email and password are required" });
      }

      const exists = await User.findOne({ email });
      if (exists) {
        return res.status(409).json({ message: "Email already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "user",
      });

      const data = buildAuthResponse(user);
      setAuthCookie(res, data.token);

      return res.status(201).json({ message: "User registered successfully", data });
    } catch (error) {
      return res.status(500).json({ message: error.message || "Something went wrong" });
    }
  },

  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "User does not exist" });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(400).json({ message: "Password does not match" });
      }

      const data = buildAuthResponse(user, "user");
      setAuthCookie(res, data.token);

      return res.status(200).json({ message: "Login success", data });
    } catch (error) {
      return res.status(500).json({ message: error.message || "Something went wrong" });
    }
  },

  logout: async (req, res) => {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout success" });
  },

  me: async (req, res) => {
    return res.status(200).json({ message: "success", data: req.user });
  },

  deleteUser: async (req, res) => {
    try {
      const data = await User.findByIdAndDelete(req.params.id).select("-password");
      if (!data) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.status(200).json({ message: "User deleted successfully", data });
    } catch (error) {
      return res.status(500).json({ message: error.message || "Something went wrong" });
    }
  },

  updateUser: async (req, res) => {
    try {
      const update = { ...req.body };
      if (req.user.role !== "admin") {
        delete update.role;
      }
      if (update.password) {
        update.password = await bcrypt.hash(update.password, 10);
      }

      const data = await User.findByIdAndUpdate(req.params.id, update, {
        new: true,
        runValidators: true,
      }).select("-password");

      if (!data) {
        return res.status(404).json({ message: "User not found" });
      }

      return res.status(200).json({ message: "User updated successfully", data });
    } catch (error) {
      return res.status(500).json({ message: error.message || "Something went wrong" });
    }
  },

  profile: async (req, res) => {
    try {
      const data = await User.findById(req.params.id).select("-password");
      if (!data) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.status(200).json({ message: "success", data });
    } catch (error) {
      return res.status(500).json({ message: error.message || "Something went wrong" });
    }
  },

  getAllUsers: async (req, res) => {
    try {
      const search = req.query.search || "";
      const users = await User.find({ name: { $regex: search, $options: "i" } })
        .select("-password")
        .sort({ createdAt: -1 });

      return res.status(200).json({ message: "success", data: users });
    } catch (error) {
      return res.status(500).json({ message: error.message || "Something went wrong" });
    }
  },
};

export default userController;
