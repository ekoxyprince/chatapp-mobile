import { isPhone, isValidPhone } from "./rules/phoneValidation";
import { validationResult, FieldValidationError } from "express-validator";
import { Request, Response, NextFunction } from "express";
import { ValidationError } from "../errors/customErrors";
import * as userRules from "./rules/userValidation";

const result = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = <FieldValidationError>errors.array()[0];
    throw new ValidationError(
      error.msg,
      error.path,
      422,
      error.location,
      error.value
    );
  }
  next();
};

export const verifyPhone = [isPhone, result];
export const validPhone = [isValidPhone, result];
export const verifyUser = [
  isValidPhone,
  ...Object.keys(userRules).map((rule, index) => {
    return Object.values(userRules)[index];
  }),
  result,
];
