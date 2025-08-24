import { body } from "express-validator";

export const firstname = body("firstname")
  .notEmpty()
  .withMessage("Firstname is required")
  .trim();

export const lastname = body("lastname")
  .notEmpty()
  .withMessage("Lastname is required")
  .trim();

export const phone = body("phone")
  .notEmpty()
  .withMessage("Mobile no is required!")
  .trim();

export const country = body("country")
  .notEmpty()
  .withMessage("Country is required")
  .trim();

export const image = body("image")
  .notEmpty()
  .withMessage("Profile image is required")
  .trim();
