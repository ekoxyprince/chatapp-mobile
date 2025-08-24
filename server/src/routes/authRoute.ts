import { Router } from "express";
import AuthController from "../controllers/AuthController";
import { verifyPhone, verifyUser } from "../validations";
import { ValidationChain } from "express-validator/lib/chain";
const router = Router();
const authController = new AuthController();

router
  .route("/verify")
  .post(<ValidationChain[]>verifyPhone, authController.verificationInit)
  .patch(<ValidationChain[]>verifyPhone, authController.verifyPhone);
router
  .route("/execute")
  .post(<ValidationChain[]>verifyUser, authController.authenticate);

export default router;
