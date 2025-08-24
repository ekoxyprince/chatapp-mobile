import {
  TouchableOpacity,
  View,
  Text,
  Image,
  StyleSheet,
  StyleProp,
  TextStyle,
} from "react-native";
import colors from "../../constants/colors";
import ImageCard from "./ImageCard";

interface ContactCardProps {
  name: string;
  status?: string | null;
  text?: string | null;
  image: string;
  isOnline: boolean;
  postedStatus: boolean;
  style?: StyleProp<TextStyle>;
  isChat?: Boolean;
  lastChatPeriod?: string;
  unreadCount?: number;
  onPress?: () => void;
}
const ContactCard: React.FC<ContactCardProps> = ({
  name,
  isOnline,
  postedStatus,
  text,
  image,
  style,
  isChat = false,
  lastChatPeriod,
  unreadCount,
  onPress,
}: ContactCardProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, style]}>
      <ImageCard isOnline={isOnline} postedStatus={postedStatus} url={image} />
      <View style={styles.textContainer}>
        <Text style={styles.titleText}>{name}</Text>
        <Text
          style={[
            styles.statusText,
            isChat && unreadCount! > 0 ? styles.unreadText : null,
          ]}
        >
          {text!?.length <= 28 ? text : text?.slice(0, 28) + "..."}
        </Text>
      </View>
      {isChat ? (
        <View style={styles.chatInfo}>
          <Text style={styles.lastChat}>{lastChatPeriod}</Text>
          {unreadCount! > 0 ? (
            <View style={styles.unread}>
              <Text style={styles.unreadMessage}>
                {unreadCount! > 99 ? "99+" : unreadCount}
              </Text>
            </View>
          ) : null}
        </View>
      ) : null}
    </TouchableOpacity>
  );
};
export default ContactCard;
const styles = StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 50,
    flexDirection: "row",
    gap: 7,
    paddingVertical: 11,
    borderBottomColor: colors.lighterGray,
    borderBottomWidth: 2,
  },
  textContainer: {
    gap: 8,
    paddingVertical: 5,
    flex: 1,
  },
  titleText: {
    fontSize: 16,
    fontWeight: "400",
  },
  statusText: {
    fontSize: 13,
    fontWeight: "300",
    color: colors.statTextColor,
  },
  chatInfo: {
    justifyContent: "center",
    alignItems: "center",
    width: 70,
  },
  lastChat: {
    fontSize: 11,
    fontWeight: "500",
    color: colors.darkerShadowColor,
  },
  unread: {
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: colors.colorInfo,
    justifyContent: "center",
    alignItems: "center",
  },
  unreadMessage: {
    fontSize: 11,
  },
  unreadText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#000",
  },
});
