import { Request, Response, NextFunction } from "express";
import userModel, { UserDocument } from "../database/models/userModel";
import { AuthenticationError } from "../errors/customErrors";
import tokenHandler from "../utils/tokenHandler";

declare global {
  namespace Express {
    interface Request {
      user?: UserDocument;
    }
  }
}

export default async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token: string | undefined =
      req.headers.authorization && req.headers.authorization.split(" ")[1];
    if (!token) throw new AuthenticationError("Invalid auth token");
    const userId = tokenHandler.verifyToken(token);
    if (!userId) throw new AuthenticationError("Invalid auth token");
    const user = await userModel.findById(userId);
    if (!user) throw new AuthenticationError("Invalid auth token");
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};
