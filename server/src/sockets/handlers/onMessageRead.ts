import { Socket } from "socket.io";
import { io } from "../../server";
import chatService from "../../services/chat/chatService";
import userService from "../../services/user/userService";

function onMessageRead(socket: Socket) {
  socket.on("readMessage", async (data) => {
    const user = await userService.getUserSocketId(data.user);
    const newChat = await chatService.getConversationMessages(
      data.conversationId
    );
    await chatService.updateConversation(data.conversationId, data.user);
    if (user) {
      io.to(user).emit("updateConversation");
      io.to(user).emit("messageReceived", newChat);
    }
    io.to(data.conversationId).emit("updateConversation");
  });
}

export default onMessageRead;
