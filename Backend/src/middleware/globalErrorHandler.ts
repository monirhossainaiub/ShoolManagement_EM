import { Request, Response, NextFunction } from "express";
import CustomError from "../utils/cutomeError";

const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  // If the error is an instance of CustomError, use its properties
  if (err instanceof CustomError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  // Handle other errors (like sequelize validation errors, database errors, etc.)
  console.error(err);

  // Send a generic server error response for unhandled errors
  return res.status(500).json({
    status: "error",
    message: "Something went wrong! Please try again later.",
  });
};

export default globalErrorHandler;
