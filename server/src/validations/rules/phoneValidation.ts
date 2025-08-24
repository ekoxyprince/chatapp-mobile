import { body } from "express-validator";
import phoneModel from "../../database/models/phoneModel";

export const isPhone = body("phone")
  .notEmpty()
  .withMessage("Mobile no required")
  .isLength({ min: 10, max: 15 })
  .withMessage("Enter a valid mobile no")
  .trim();

export const isValidPhone = body("phone")
  .notEmpty()
  .withMessage("Mobile no required")
  .isLength({ min: 10, max: 15 })
  .withMessage("Enter a valid Mobile no")
  .custom((value, { req }) => {
    return phoneModel
      .findOne({ phone: value, isVerified: true })
      .then((phone) => {
        if (!phone) {
          return Promise.reject("Mobile no not verified");
        }
      });
  })
  .trim();
