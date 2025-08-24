import { Schema } from "mongoose";
import queryService, { MessageBody } from "./queryService";

class ChatService {
  createOrFindConversation = async (user1: string, user2: string) => {
    const conversation = await queryService.findOrCreateConversation(
      user1,
      user2
    );
    return { conversationId: conversation._id };
  };
  getUserConversations = async (user: string) => {
    const conversations = await queryService.findConversations(user);
    return conversations;
  };
  sendMessage = async (body: MessageBody) => {
    const message = await queryService.createMessage(body);
    await queryService.updateConversation(
      <string>message._id,
      message.conversationId,
      body.sender
    );
  };
  getConversationMessages = async (conversationId: string) => {
    const messages = await queryService.getConversationMessages(conversationId);
    return messages;
  };
  updateConversation = async (
    conversationId: Schema.Types.ObjectId | string,
    receiverId: string
  ) => {
    await queryService.updateConversationMessages(conversationId);
    await queryService.updateReadCount(conversationId, receiverId);
  };
}

export default new ChatService();
