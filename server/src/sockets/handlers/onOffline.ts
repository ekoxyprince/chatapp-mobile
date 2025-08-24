import { Socket } from "socket.io";
import userService from "../../services/user/userService";
import { UserBody } from "../../services/user/queryService";
import { io } from "../../server";
interface UpdateData extends UserBody {
  isOnline: boolean;
  status: string;
}

function onOffline(socket: Socket) {
  socket.on("disconnect", async (auth) => {
    const id = socket.id;
    console.log("Socket disconnected: ", id);
    if (!id) return false;
    const user = await userService.getUserBySocketId(id);
    await userService.updateBySocket(id, {
      isOnline: false,
      status: "offline",
      socketId: undefined,
    } as UpdateData);
    if (user) {
      const contacts = user?.contacts;
      for (const friend of contacts!) {
        const userContact = await userService.fetchUserDetails(friend.user);
        if (userContact?.socketId) {
          io.to(userContact.socketId).emit("updateDetails", userContact);
        }
      }
    }
  });
}

export default onOffline;
