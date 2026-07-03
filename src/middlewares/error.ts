import type { Request, Response, NextFunction } from "express";

class ErrorHandling {
  static internalServerError(
    err: Error,
    req: Request,
    res: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    next: NextFunction,
  ) {
    console.log({
      error: err.message,
      stack: err.stack,
      method: req.method,
      url: req.originalUrl,
    });

    const statusCode = res.statusCode;
    const errorMessage =
      process.env.NODE_ENV === "production"
        ? "Internal Server Error"
        : err.message;

    return res
      .status(statusCode)
      .json({ success: false, message: errorMessage });
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  static notFoundError(req: Request, res: Response, next: NextFunction) {
    return res
      .status(res.statusCode)
      .json({ success: false, message: "Resource Not Found" });
  }
}

export default ErrorHandling;
