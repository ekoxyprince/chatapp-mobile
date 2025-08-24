import { Socket } from "socket.io";
import tokenHandler from "../../utils/tokenHandler";
import chatService from "../../services/chat/chatService";

function onConvoUpdate(socket: Socket) {
  socket.on("changes", async (token) => {
    const id = tokenHandler.verifyToken(token);
    if (!id) return false;
    const data = await chatService.getUserConversations(id);
    socket.emit("updateUserConversations", data);
  });
}

export default onConvoUpdate;
