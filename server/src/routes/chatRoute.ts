import { Router } from "express";
import ChatController from "../controllers/ChatController";
const router = Router();
const controller = new ChatController();

router.route("/").get(controller.getUserChats).post(controller.createOrGetChat);
router.route("/message").post(controller.sendMessage);
router.route("/messages/:id").get(controller.retrieveMessages);

export default router;
