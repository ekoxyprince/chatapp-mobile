import { registerSheet, SheetDefinition } from "react-native-actions-sheet";
import ChatSheet from "./sheets/ChatSheet";
import { ContactType } from "../../../types/users";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootTypeParamList } from "../../../types/navigation";

registerSheet("chat-sheet", ChatSheet);

declare module "react-native-actions-sheet" {
  interface Sheets {
    "chat-sheet": SheetDefinition<{
      payload: {
        value: ContactType[];
        navigator: NativeStackNavigationProp<RootTypeParamList, "Chats">;
      };
    }>;
  }
}
export {};
