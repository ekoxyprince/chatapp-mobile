import asyncHandler from "../utils/asyncHandler";
import verifyService from "../services/phone/verifyService";
import tokenHandler from "../utils/tokenHandler";
import authService from "../services/user/authService";

export default class AuthController {
  verificationInit = asyncHandler(async (req, res) => {
    const { phone } = req.body;
    const otp = Math.floor(Math.random() * 9000 + 1000);
    await verifyService.init({ phone, otp });
    res.status(200).json({
      success: true,
      message: `Code has been sent to ${phone}`,
    });
  });
  verifyPhone = asyncHandler(async (req, res) => {
    await verifyService.verify(req.body);
    res.status(200).json({
      success: true,
      message: "Phone verified",
    });
  });
  authenticate = asyncHandler(async (req, res) => {
    const id = await authService.authenticateUser(req.body);
    const accessToken = tokenHandler.generateToken(id);
    await verifyService.deletePhone(req.body.phone);
    res.status(200).json({
      success: true,
      message: "User authenticated successfully",
      accessToken,
    });
  });
}
