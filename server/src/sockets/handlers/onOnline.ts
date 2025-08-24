import { Socket } from "socket.io";
import tokenHandler from "../../utils/tokenHandler";
import userService from "../../services/user/userService";
import { UserBody } from "../../services/user/queryService";
import { io } from "../../server";
interface UpdateData extends UserBody {
  isOnline: boolean;
  status: string;
  socketId: string;
}

function onOnline(socket: Socket) {
  socket.on("active-connect", async (auth) => {
    console.log("active-connect");
    if (!auth.isAuth) return false;
    const id = tokenHandler.verifyToken(auth.token);
    if (!id) return false;
    const user = await userService.fetchUserDetails(id);
    await userService.updateDetails(id, {
      isOnline: true,
      status: "online",
      socketId: socket.id,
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

export default onOnline;
