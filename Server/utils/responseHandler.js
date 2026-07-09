export const successResponse = (res, statusCode = 200, message = "Success", data = {}) =>
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });

export const errorResponse = (res, statusCode = 500, message = "Internal server error", data = {}) =>
  res.status(statusCode).json({
    success: false,
    message,
    data,
  });
