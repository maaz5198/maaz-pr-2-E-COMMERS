import jwt from "jsonwebtoken";
import Admin from "../models/admin.model.js";
import User from "../models/user.model.js";
import { errorResponse } from "../utils/responseHandler.js";

export const protect = async (req, res, next) => {
  try {
    const bearerToken = req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.split(" ")[1]
      : null;
    const token = req.cookies?.token || bearerToken;

    if (!token) {
      return errorResponse(res, 401, "Authentication required");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user =
      decoded.role === "admin"
        ? await Admin.findById(decoded.id).select("-password")
        : await User.findById(decoded.id).select("-password");

    if (!user) {
      return errorResponse(res, 401, "User no longer exists");
    }

    req.user = decoded.role === "admin" ? user : { ...user.toObject(), role: "user" };
    next();
  } catch (error) {
    error.statusCode = 401;
    error.message = "Invalid or expired token";
    next(error);
  }
};
