import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import ActionSheet from "react-native-actions-sheet";
import colors from "../../../../constants/colors";
import { SheetProps } from "react-native-actions-sheet";
import ConvoCard from "../../ConvoCard";
import { useSelector, UseSelector } from "react-redux";
import { StateTypes } from "../../../../store";
import { useToast } from "react-native-toast-notifications";
import RestApi from "../../../../services/rest-api";
import { SheetManager } from "react-native-actions-sheet";
const request = new RestApi();
interface CreateConvoProps {
  userId: string;
  user: string;
  image: string;
}

const ChatSheet: React.FC<SheetProps<"chat-sheet">> = (
  props: SheetProps<"chat-sheet">
) => {
  const token = useSelector((state: StateTypes) => state.auth.token);
  const toast = useToast();
  async function handleCreateConvo(data: CreateConvoProps) {
    try {
      const resp = await request.post(
        "/chats",
        {
          user: data.userId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      SheetManager.hide("chat-sheet");
      props.payload?.navigator.navigate("Chat", {
        chatId: resp.data.conversationId,
        user: data.user,
        image: data.image,
      });
    } catch (error) {
      const err = error as Error;
      toast.show(err.message, { type: "success" });
    }
  }
  return (
    <ActionSheet containerStyle={styles.screen}>
      <View style={styles.body}>
        <View style={styles.titleWrapper}>
          <TouchableOpacity style={styles.rule}></TouchableOpacity>
          <Text style={styles.requestTitleText}>Start Conversation With</Text>
        </View>
        <FlatList
          style={styles.wrapper}
          data={props.payload?.value}
          renderItem={({ item }) => {
            return (
              <ConvoCard
                name={item.user.firstname + " " + item.user.lastname}
                text={item.user.phone}
                image={item.user.image}
                onPress={handleCreateConvo.bind(this, {
                  user: item.user.firstname + " " + item.user.lastname,
                  userId: item.user._id,
                  image: item.user.image,
                })}
              />
            );
          }}
        />
      </View>
    </ActionSheet>
  );
};
export default ChatSheet;
const { height } = Dimensions.get("window");
const styles = StyleSheet.create({
  screen: {
    height: height / 1.5,
  },
  body: {
    gap: 10,
    padding: 5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  titleWrapper: {
    alignItems: "center",
    gap: 10,
    padding: 10,
  },
  rule: {
    width: 140,
    height: 6,
    backgroundColor: colors.darkerShadowColor,
    borderRadius: 30,
  },
  requestTitleText: {
    fontSize: 18,
    color: colors.primaryColor,
    fontWeight: "500",
  },
  wrapper: {
    width: "100%",
    height: "100%",
  },
});
