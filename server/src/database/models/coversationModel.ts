import mongoose, { Document, Schema, Model } from "mongoose";

export interface ParticipantType {
  user: string;
  unreadCount: number;
}

export interface ConversationDocument extends Document {
  participants: ParticipantType[];
  startedBy: Schema.Types.ObjectId;
  lastMessage: Schema.Types.ObjectId;
  isGroup: boolean;
  groupName?: string;
  groupImage?: string;
  createdAt: Date;
  updatedAt: Date;
  isModified(path?: string): boolean;
  updateConvo(messageId: string, sender: string): Promise<void>;
  updateRead(sender: string): Promise<void>;
}
const conversationSchema: Schema<ConversationDocument> =
  new Schema<ConversationDocument>({
    participants: [
      {
        user: {
          type: Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        unreadCount: {
          type: Number,
          required: true,
          default: 0,
        },
      },
    ],
    startedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    lastMessage: {
      type: Schema.Types.ObjectId,
      ref: "Message",
    },
    isGroup: {
      type: Boolean,
      default: false,
    },
    groupName: String,
    groupImage: String,
    createdAt: {
      type: Date,
      required: true,
      default: mongoose.now(),
    },
    updatedAt: {
      type: Date,
      required: true,
      default: mongoose.now(),
    },
  });

conversationSchema.pre<ConversationDocument>("save", async function (next) {
  if (this.isModified()) {
    this.updatedAt = mongoose.now();
  }
  next();
});

conversationSchema.methods.updateConvo = async function (
  messageId: string,
  sender: string
) {
  this.lastMessage = messageId;
  const participants: ParticipantType[] = this.participants;
  participants.map((p) => {
    if (p.user.toString() != sender) {
      p.unreadCount += 1;
    }
    return p;
  });
  await this.save();
};
conversationSchema.methods.updateRead = async function (receiver: string) {
  const participants: ParticipantType[] = this.participants;
  participants.map((p) => {
    if (p.user.toString() == receiver) {
      p.unreadCount = 0;
    }
    return p;
  });
  await this.save();
};

const conversationModel: Model<ConversationDocument> =
  mongoose.model<ConversationDocument>("Conversation", conversationSchema);

export default conversationModel;
