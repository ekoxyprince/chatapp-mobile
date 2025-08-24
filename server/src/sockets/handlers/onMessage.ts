import { Socket } from "socket.io";
import { io } from "../../server";
import chatService from "../../services/chat/chatService";
import queryService from "../../services/chat/queryService";
import userService from "../../services/user/userService";

function onMessage(socket: Socket) {
  socket.on("joinRoom", (data) => {
    socket.join(data.room);
  });
  socket.on("newMessage", async (data) => {
    await chatService.sendMessage(data);
    const newChat = await chatService.getConversationMessages(
      data.conversationId
    );
    const conversation = await queryService.findConversationById(
      data.conversationId
    );
    const receipient = await conversation?.participants.filter(
      (p) => data.sender != p.user
    );
    const socketId = await userService.getUserSocketId(
      receipient![0].user.toString()
    );
    if (socketId) {
      io.to(socketId).emit("updateConversation");
    }
    io.to(data.conversationId).emit("messageReceived", newChat);
    io.to(data.conversationId).emit("updateConversation");
  });
}

export default onMessage;
