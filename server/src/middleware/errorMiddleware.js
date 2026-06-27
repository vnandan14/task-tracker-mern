export function notFound(req, res, next) {
  const error = new Error(`Not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
}

export function errorHandler(error, _req, res, _next) {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((item) => item.message);
    res.status(400).json({ message: messages.join(", ") });
    return;
  }

  if (error.name === "CastError") {
    res.status(400).json({ message: "Invalid task id" });
    return;
  }

  res.status(statusCode).json({
    message: error.message || "Server error",
    stack: process.env.NODE_ENV === "production" ? undefined : error.stack
  });
}
