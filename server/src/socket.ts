import { Server } from "socket.io";
import http from "node:http";

let io: Server | undefined;
export default {
  init: (httpServer: http.Server) => {
    io = new Server(httpServer, {
      cors: {
        origin: "",
        credentials: true,
      },
    });
    return io;
  },
  getIo: () => {
    if (!io) {
      throw new Error("Error initializing socket");
    }
    return io;
  },
};
