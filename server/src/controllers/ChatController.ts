import chatService from "../services/chat/chatService";
import asyncHandler from "../utils/asyncHandler";

export default class ChatController {
  createOrGetChat = asyncHandler(async (req, res) => {
    const data = await chatService.createOrFindConversation(
      <string>req.user!._id,
      req.body.user
    );
    res.status(200).json({
      success: true,
      message: "Chat session!",
      data,
    });
  });
  getUserChats = asyncHandler(async (req, res) => {
    const data = await chatService.getUserConversations(<string>req.user!._id);
    res.status(200).json({
      success: true,
      message: "Chats retrieved!",
      data,
    });
  });
  sendMessage = asyncHandler(async (req, res) => {
    await chatService.sendMessage({
      ...req.body,
      sender: <string>req.user!._id,
    });
    res.status(201).json({
      success: true,
      message: "Message sent!",
    });
  });
  retrieveMessages = asyncHandler(async (req, res) => {
    const data = await chatService.getConversationMessages(req.params.id);
    res.status(200).json({
      success: true,
      message: "Messages retrieved!",
      data,
    });
  });
}
