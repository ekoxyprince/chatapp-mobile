import app from "./app";
import http from "node:http";
import config from "./config";
import mongoose from "mongoose";
import connectDb from "./database";
import webSocket from "./socket";
import socketHandler from "./sockets";

const server = http.createServer(app);
export const io = webSocket.init(server);

connectDb();
server.listen(config.port);
server.on("listening", () => console.log(`Running on port ${config.port}`));
server.on("close", () => console.log(`Server connection closed`));
io.on("connection", socketHandler);
mongoose.connection.on("connected", () => console.log("connected to database"));
