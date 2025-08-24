import mongoose, { Document, Schema, Model } from "mongoose";

export enum STATUS {
  READ = "read",
  SENT = "sent",
}
export interface MessageDocument extends Document {
  conversationId: Schema.Types.ObjectId;
  message: string;
  sender: Schema.Types.ObjectId;
  isReply: boolean;
  replied: Schema.Types.ObjectId;
  hasAttachment: boolean;
  attachment: string;
  status: STATUS;
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema: Schema<MessageDocument> = new Schema<MessageDocument>({
  conversationId: {
    type: Schema.Types.ObjectId,
    ref: "Conversation",
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  sender: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  isReply: {
    type: Boolean,
    required: true,
    default: false,
  },
  replied: {
    type: Schema.Types.ObjectId,
    ref: "Message",
  },
  hasAttachment: {
    type: Boolean,
    required: true,
    default: false,
  },
  attachment: String,
  status: {
    type: String,
    enum: [STATUS.READ, STATUS.SENT],
    default: STATUS.SENT,
  },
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
MessageSchema.pre<MessageDocument>("save", async function (next) {
  if (this.isModified()) {
    this.updatedAt = mongoose.now();
  }
  next();
});

const messageModel: Model<MessageDocument> = mongoose.model<MessageDocument>(
  "Message",
  MessageSchema
);

export default messageModel;
