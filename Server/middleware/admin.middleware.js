import { errorResponse } from "../utils/responseHandler.js";

export const adminOnly = (req, res, next) => {
  if (req.user?.role === "admin") {
    next();
    return;
  }

  errorResponse(res, 403, "Admin access required");
};
