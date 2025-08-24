import { UserDocument } from "../../database/models/userModel";
import { BadrequestError } from "../../errors/customErrors";
import queryService, { UserBody } from "./queryService";

class UserService {
  fetchUserDetails = async (id: string): Promise<UserDocument | null> => {
    const user = await queryService.findById(id);
    return user;
  };
  searchUser = async (q: string): Promise<UserDocument[]> => {
    const users = await queryService.searchUser(q);
    return users;
  };
  findUserByPhone = async (phone: string): Promise<UserDocument> => {
    const user = await queryService.findByPhone(phone);
    if (!user) throw new BadrequestError("No user found");
    return user;
  };
  addFriend = async (phone: string, userId: string): Promise<void> => {
    const user = await queryService.findByPhone(phone);
    if (!user) throw new BadrequestError("Invalid phone number");
    await queryService.updateFriendRequest(<string>user._id, userId);
  };
  acceptRequest = async (phone: string, userId: string): Promise<void> => {
    const user = await queryService.findByPhone(phone);
    if (!user) throw new BadrequestError("Invalid phone number");
    await queryService.removeRequest(<string>user._id, userId);
    await queryService.addContact(<string>user._id, userId);
    await queryService.addContact(userId, <string>user._id);
  };
  rejectRequest = async (phone: string, userId: string): Promise<void> => {
    const user = await queryService.findByPhone(phone);
    if (!user) throw new BadrequestError("Invalid phone number");
    await queryService.removeRequest(<string>user._id, userId);
  };
  updateDetails = async (id: string, body: UserBody) => {
    await queryService.update(id, body);
  };
  updateBySocket = async (socketId: string, body: UserBody) => {
    await queryService.findAndUpdateBySocket(socketId, body);
  };
  getUserSocketId = async (id: string) => {
    const user = await queryService.findById(id);
    return user?.socketId;
  };
  getUserBySocketId = async (id: string) => {
    const user = await queryService.findBySocketId(id);
    return user;
  };
}

export default new UserService();
