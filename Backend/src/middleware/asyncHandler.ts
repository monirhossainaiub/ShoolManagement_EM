import { Request, Response, NextFunction } from "express";

// Updated asyncHandler for Express route handlers
export const asyncHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next); // Automatically catch async errors
};

