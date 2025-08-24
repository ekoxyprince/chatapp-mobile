import userModel, {
  UserDocument,
  friendRequestsType,
} from "../../database/models/userModel";
import { BadrequestError } from "../../errors/customErrors";

export interface UserBody {
  firstname: string;
  lastname: string;
  image: string;
  country: string;
  phone: string;
  socketId?: string;
}

class QueryService {
  create(body: UserBody) {
    return userModel
      .create(body)
      .then((user) => user)
      .catch((error) => {
        throw new Error(error);
      });
  }
  findById(id: string): Promise<UserDocument | null> {
    return userModel
      .findById(id)
      .populate("friendRequests.user")
      .populate("contacts.user")
      .then((user) => user)
      .catch((error) => {
        throw new Error(error);
      });
  }
  update(id: string, body: UserBody) {
    return userModel
      .findByIdAndUpdate(id, body)
      .then((user) => user)
      .catch((error) => {
        throw new Error(error);
      });
  }
  findByPhone(phone: string): Promise<UserDocument | null> {
    return userModel
      .findOne({ phone })
      .then((user) => user)
      .catch((error) => {
        throw new Error(error);
      });
  }
  findBySocketId(socketId: string): Promise<UserDocument | null> {
    return userModel
      .findOne({ socketId })
      .then((user) => user)
      .catch((error) => {
        throw new Error(error);
      });
  }
  createOrUpdate(body: UserBody): Promise<UserDocument> {
    return this.findByPhone(body.phone)
      .then((user) => {
        if (user) {
          user["firstname"] = body.firstname;
          user["lastname"] = body.lastname;
          user["image"] = body.image;
          user["socketId"] = body.socketId && `${body.socketId}`;
          return user.save();
        }
        return userModel.create(body);
      })
      .then((user) => user)
      .catch((error) => {
        throw new Error(error);
      });
  }
  searchUser(q: string): Promise<UserDocument[]> {
    return userModel
      .find({
        $or: [
          { firstname: { $regex: new RegExp(q), $options: "i" } },
          { lastname: { $regex: new RegExp(q), $options: "i" } },
        ],
      })
      .sort("-createdAt")
      .then((users) => users)
      .catch((error) => {
        throw new Error(error);
      });
  }
  updateFriendRequest(id: string, userId: string): Promise<UserDocument> {
    return userModel
      .findById(id)
      .then((user) => {
        if (!user) throw new BadrequestError("No user found!");
        if (id == userId) throw new BadrequestError("You can't add user");
        if (user.verifyRequest(userId))
          throw new BadrequestError("Request already sent.");
        user.friendRequests.push({ user: userId } as friendRequestsType);
        return user.save().then((user) => user);
      })
      .catch((error) => {
        if (error instanceof BadrequestError) {
          throw new BadrequestError(error.message);
        }
        throw new Error(error);
      });
  }
  addContact(id: string, userId: string): Promise<UserDocument | undefined> {
    return userModel
      .findById(userId)
      .then((user) => {
        return user?.addContact(id);
      })
      .catch((error) => {
        throw new Error(error);
      });
  }
  removeRequest(id: string, userId: string): Promise<UserDocument | undefined> {
    return userModel
      .findById(userId)
      .then((user) => {
        return user?.removeRequest(id);
      })
      .catch((error) => {
        throw new Error(error);
      });
  }
  findAndUpdateBySocket(socketId: string, body: UserBody) {
    return userModel
      .findOneAndUpdate({ socketId }, body)
      .then((user) => user)
      .catch((error) => {
        throw new Error(error);
      });
  }
}

export default new QueryService();
