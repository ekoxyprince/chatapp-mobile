import { io } from "socket.io-client";
import { base } from "./rest-api";
const baseURL = base.replace("/api", "");

const socket = io(baseURL, {
  transports: ["websocket"],
});

export default socket;
