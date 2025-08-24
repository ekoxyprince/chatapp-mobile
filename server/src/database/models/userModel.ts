import mongoose, { Document, Model, Schema } from "mongoose";
enum MEDIA_TYPE {
  VIDEO = "video",
  IMAGE = "IMAGE",
}
type ViewerType = {
  user: Schema.Types.ObjectId;
  viewedDate: Date;
};
export type ContactType = { created: Date; user: string };
export type StoryType = {
  created: Date;
  media_type: MEDIA_TYPE;
  media_url: string;
  viewedBy: ViewerType[];
};
export type friendRequestsType = {
  created: Date;
  user: string;
  approved: boolean;
};

export interface UserDocument extends Document {
  firstname: string;
  lastname: string;
  image: string;
  country: string;
  phone: string;
  status: string;
  contacts: ContactType[];
  stories: StoryType[];
  friendRequests: friendRequestsType[];
  isOnline: boolean;
  enabledPushNotification: boolean;
  enabledEmailNotification: boolean;
  createdAt: Date;
  updatedAt: Date;
  socketId?: string;
  isModified: (path?: string) => boolean;
  verifyRequest: (userId: string) => boolean;
  addContact: (userId: string) => UserDocument;
  removeRequest: (userId: string) => UserDocument;
  getUpdate: () => UserDocument;
}

const userSchema: Schema = new Schema<UserDocument>({
  firstname: {
    type: String,
    required: true,
  },
  lastname: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
    default: "online",
  },
  phone: {
    type: String,
    required: true,
  },
  socketId: {
    type: String,
  },
  contacts: [
    {
      created: { type: Date, default: mongoose.now() },
      user: { type: Schema.Types.ObjectId, ref: "User" },
    },
  ],
  friendRequests: [
    {
      created: { type: Date, default: mongoose.now() },
      user: { type: Schema.Types.ObjectId, ref: "User", unique: true },
      approved: { type: Boolean, default: false },
    },
  ],
  stories: [
    {
      created: { type: Date, default: mongoose.now() },
      media_url: { type: String },
      media_type: {
        type: String,
        enum: [MEDIA_TYPE.IMAGE, MEDIA_TYPE.VIDEO],
      },
      viewedDate: Date,
    },
  ],
  isOnline: {
    type: Boolean,
    required: true,
    default: true,
  },
  enabledPushNotification: {
    type: Boolean,
    required: true,
    default: false,
  },
  enabledEmailNotification: {
    type: Boolean,
    required: true,
    default: true,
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
userSchema.pre<UserDocument>("save", async function (next) {
  if (this.isModified()) {
    this.updatedAt = mongoose.now();
  }
  next();
});
userSchema.pre<UserDocument>("findOneAndUpdate", async function (next) {
  const update = this.getUpdate();
  if (update) {
    update.updatedAt = mongoose.now();
  }
  next();
});
userSchema.methods.verifyRequest = function (userId: string) {
  const existingRequest: friendRequestsType[] = this.friendRequests;
  const existingContacts: ContactType[] = this.contacts;
  const request = existingRequest.filter((f) => f.user.toString() == userId);
  const contacts = existingContacts.filter((c) => c.user.toString() == userId);
  if (request.length > 0 || contacts.length > 0) {
    return true;
  }
  return false;
};
userSchema.methods.removeRequest = async function (userId: string) {
  const existingRequests: friendRequestsType[] = this.friendRequests;
  const requests = existingRequests.filter((f) => f.user.toString() != userId);
  this.friendRequests = requests;
  const saved: UserDocument = await this.save();
  return saved;
};
userSchema.methods.addContact = async function (userId: string) {
  const existingContacts: ContactType[] = this.contacts;
  const contact = { user: userId };
  existingContacts.push(contact as ContactType);
  const saved: UserDocument = await this.save();
};
const userModel: Model<UserDocument> = mongoose.model<UserDocument>(
  "User",
  userSchema
);

export default userModel;
