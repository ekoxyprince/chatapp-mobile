import { Router } from "express";
import UserController from "../controllers/UserController";
const controller = new UserController();

const router = Router();

router
  .route("/details")
  .get(controller.getDetails)
  .patch(controller.updateDetails);
router.route("/search").get(controller.searchUsers);
router.route("/add/:phone").post(controller.sendFriendRequest);
router
  .route("/request/:phone")
  .get(controller.findUserByPhone)
  .patch(controller.acceptRequest)
  .delete(controller.rejectRequest);

export default router;
