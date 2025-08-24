import { Request, Response, NextFunction } from "express";
import { CustomError, NotfoundError } from "../errors/customErrors";

export default (
  error: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const statusCode = error.code || 500;
  res.status(statusCode).json({
    message: error.message,
    success: false,
    path: error.path,
    value: error.path,
    field: error.field,
    stack: error.stack,
  });
};

export const notFound = (req: Request, res: Response) => {
  throw new NotfoundError("Resource not found", req.originalUrl);
};
