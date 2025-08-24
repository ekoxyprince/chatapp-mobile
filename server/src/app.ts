import express from "express";
import bodyParser from "body-parser";
import authRoute from "./routes/authRoute";
import userRoute from "./routes/userRoute";
import chatRoute from "./routes/chatRoute";
import compression from "compression";
import helmet from "helmet";
import logger from "morgan";
import customErrorHandler, { notFound } from "./middlewares/errorMiddleware";
import auth from "./middlewares/authMiddleware";

const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(compression());
app.use(helmet());
app.use(logger("dev"));

app.use("/api/auth", authRoute);
app.use("/api/user", [auth], userRoute);
app.use("/api/chats", [auth], chatRoute);
app.use(notFound);
app.use(customErrorHandler);

export default app;
