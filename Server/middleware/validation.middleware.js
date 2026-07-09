import { validationResult } from "express-validator";
import { errorResponse } from "../utils/responseHandler.js";

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    next();
    return;
  }

  errorResponse(res, 400, "Validation failed", errors.array());
};
