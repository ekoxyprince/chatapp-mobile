export default interface UserTypes {
  _id: string;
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
}
export interface ContactType {
  created: Date;
  user: UserTypes;
}

export interface StoryType {}

export interface friendRequestsType {}
