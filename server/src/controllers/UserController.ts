import asyncHandler from "../utils/asyncHandler";
import userService from "../services/user/userService";

export default class UserController {
  getDetails = asyncHandler(async (req, res) => {
    const user = await userService.fetchUserDetails(<string>req.user!._id);
    res.status(200).json({
      success: true,
      message: "Details retrieved",
      data: user,
    });
  });
  updateDetails = asyncHandler(async (req, res) => {
    await userService.updateDetails(<string>req.user!._id, req.body);
    res.status(200).json({
      success: true,
      message: "Details updated",
    });
  });
  searchUsers = asyncHandler(async (req, res) => {
    const users = await userService.searchUser(<string>req.query.q);
    res.status(200).json({
      success: true,
      message: "Users retrieved",
      data: users,
    });
  });
  findUserByPhone = asyncHandler(async (req, res) => {
    const data = await userService.findUserByPhone(req.params.phone);
    res.status(200).json({
      success: true,
      message: "User retrieved",
      data,
    });
  });
  sendFriendRequest = asyncHandler(async (req, res) => {
    await userService.addFriend(req.params.phone, <string>req.user!._id);
    res.status(200).json({
      success: true,
      message: "Friend request sent",
    });
  });
  acceptRequest = asyncHandler(async (req, res) => {
    await userService.acceptRequest(req.params.phone, <string>req.user!._id);
    res.status(200).json({
      success: true,
      message: "Friend request accepted",
    });
  });
  rejectRequest = asyncHandler(async (req, res) => {
    await userService.rejectRequest(req.params.phone, <string>req.user!._id);
    res.status(200).json({
      success: true,
      message: "Friend request declined",
    });
  });
}
