import UserTypes from "./users";
export default interface ChatType {
  _id: string;
  participants: ParticipantType[];
  startedBy: UserTypes;
  lastMessage: MessageType;
  isGroup: boolean;
  groupName?: string;
  groupImage?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ParticipantType {
  user: UserTypes;
  unreadCount: number;
}
enum STATUS {
  READ = "read",
  SENT = "sent",
}
export interface MessageType {
  _id: string;
  conversationId: string;
  message: string;
  sender: UserTypes;
  isReply: boolean;
  replied: MessageType;
  hasAttachment: boolean;
  attachment: string;
  status: STATUS;
  createdAt: Date;
  updatedAt: Date;
}
