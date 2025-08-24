import conversationModel, {
  ConversationDocument,
} from "../../database/models/coversationModel";
import messageModel, {
  MessageDocument,
} from "../../database/models/messageModel";
import { BadrequestError } from "../../errors/customErrors";
import { Schema } from "mongoose";
import { STATUS } from "../../database/models/messageModel";
export interface MessageBody {
  sender: string;
  conversationId: string;
  message: string;
  isReply?: boolean;
  replied?: string;
  hasAttachment?: boolean;
  attachment?: string;
}

class QueryService {
  findOrCreateConversation(user1: string, user2: string) {
    return conversationModel
      .findOne({
        participants: {
          $all: [
            { $elemMatch: { user: user1 } },
            { $elemMatch: { user: user2 } },
          ],
        },
      })
      .then((conversation: ConversationDocument | null) => {
        if (!conversation) {
          return conversationModel.create({
            startedBy: user1,
            participants: [{ user: user1 }, { user: user2 }],
          });
        }
        return conversation;
      })
      .then((conversation) => conversation)
      .catch((error) => {
        throw new Error(error);
      });
  }
  findConversations(user: string) {
    return conversationModel
      .find({
        participants: {
          $elemMatch: { user },
        },
      })
      .populate(
        "participants.user",
        "firstname lastname image isOnline status stories"
      )
      .populate("startedBy", "firstname lastname image")
      .populate("lastMessage")
      .sort("-updatedAt")
      .then((conversations: ConversationDocument[]) => conversations)
      .catch((err) => {
        throw new Error(err);
      });
  }
  findConversationById(id: Schema.Types.ObjectId | string) {
    return conversationModel
      .findById(id)
      .then((conversation: ConversationDocument | null) => conversation)
      .catch((err) => {
        throw new Error(err);
      });
  }
  updateConversation(
    messageId: string,
    id: Schema.Types.ObjectId,
    senderId: string
  ) {
    return this.findConversationById(id)
      .then((conversation) => {
        if (!conversation) throw new BadrequestError("No Conversation found!");
        return conversation?.updateConvo(messageId, senderId);
      })
      .catch((err) => {
        if (err instanceof BadrequestError) {
          throw new BadrequestError(err.message);
        }
        throw new Error(err);
      });
  }
  updateReadCount(id: Schema.Types.ObjectId | string, receiverId: string) {
    return this.findConversationById(id)
      .then((conversation) => {
        if (!conversation) throw new BadrequestError("No Conversation found!");
        return conversation?.updateRead(receiverId);
      })
      .catch((err) => {
        if (err instanceof BadrequestError) {
          throw new BadrequestError(err.message);
        }
        throw new Error(err);
      });
  }
  createMessage(body: MessageBody) {
    return messageModel
      .create(body)
      .then((message: MessageDocument) => message)
      .catch((err) => {
        throw new Error(err);
      });
  }
  getConversationMessages(conversationId: string) {
    return messageModel
      .find({ conversationId })
      .populate("sender", "firstname lastname image")
      .populate("replied")
      .then((conversations) => conversations)
      .catch((error) => {
        throw new Error(error);
      });
  }
  updateConversationMessages(conversationId: string | Schema.Types.ObjectId) {
    return messageModel
      .find({ conversationId })
      .then((messages) => {
        for (const message of messages) {
          message["status"] = STATUS.READ;
          message.save();
        }
      })
      .catch((error) => {
        throw new Error(error);
      });
  }
}

export default new QueryService();
