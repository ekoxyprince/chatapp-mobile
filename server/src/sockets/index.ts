import { Socket } from "socket.io";
import { io } from "../server";
import onOnline from "./handlers/onOnline";
import onOffline from "./handlers/onOffline";
import onMessage from "./handlers/onMessage";
import onConvoUpdate from "./handlers/onConvoUpdate";
import onMessageRead from "./handlers/onMessageRead";

function socketHandler(socket: Socket): void {
  onOnline(socket);
  onOffline(socket);
  onMessage(socket);
  onConvoUpdate(socket);
  onMessageRead(socket);
  console.log("connected to Socket ID: ", socket.id);
}

export default socketHandler;
