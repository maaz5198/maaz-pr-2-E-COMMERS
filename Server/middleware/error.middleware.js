import { errorResponse } from "../utils/responseHandler.js";

export const notFoundHandler = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export const errorHandler = (error, req, res, next) => {
  const statusCode = error.statusCode || error.status || 500;
  const message = statusCode === 500 ? "Internal server error" : error.message;

  if (process.env.NODE_ENV !== "test") {
    console.error(error);
  }

  return errorResponse(res, statusCode, message, {
    ...(process.env.NODE_ENV === "production" ? {} : { stack: error.stack }),
  });
};
