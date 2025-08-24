import { ParamListBase } from "@react-navigation/native";

export interface RootTypeParamList extends ParamListBase {
  Chat: { chatId: string; user: string; image?: string; me?: string };
}
