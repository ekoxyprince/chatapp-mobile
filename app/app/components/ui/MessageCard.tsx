import React from "react";
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  Platform,
} from "react-native";
import colors from "../../constants/colors";
export interface MessageProps {
  id: string;
  message: string;
  hasReply: boolean;
  hasAttachment: boolean;
  sent: boolean;
  attachment?: string;
  reply?: string;
  user?: string;
  repliedBy?: string;
  time: string;
  status: string;
}

const MessageCard: React.FC<MessageProps> = ({
  id,
  message,
  hasAttachment,
  hasReply,
  sent,
  attachment,
  reply,
  user,
  repliedBy,
  time,
  status,
}: MessageProps) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View
        style={[
          styles.contentContainer,
          sent ? styles.sentStyle : styles.receiveStyle,
        ]}
      >
        {hasReply ? (
          <View
            style={[
              styles.replyStyle,
              sent ? styles.sentReplyBorder : styles.receiveReplyBorder,
            ]}
          >
            <Text
              style={[
                styles.replyText,
                sent ? styles.receiveColorText : styles.sentColorText,
              ]}
            >
              {repliedBy}
            </Text>
            <Text
              style={[
                styles.text,
                sent ? styles.sentTextColor : styles.receiveTextColor,
              ]}
            >
              {reply}
            </Text>
          </View>
        ) : null}
        <Text style={[sent ? styles.sentTextColor : styles.receiveTextColor]}>
          {message}
        </Text>
        <View style={styles.textStatus}>
          <Text
            style={[
              styles.text,
              sent ? styles.sentTextColor : styles.receiveTextColor,
            ]}
          >
            {time}. {sent ? status : ""}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default MessageCard;
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 10,
  },
  contentContainer: {
    padding: 10,
    gap: 3,
  },
  textStatus: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 1,
  },
  sentStyle: {
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderBottomLeftRadius: 15,
    backgroundColor: colors.primaryColor,
    marginLeft: "auto",
  },
  receiveStyle: {
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
    backgroundColor: colors.white,
  },
  replyStyle: {
    backgroundColor: "#0002",
    borderLeftWidth: 3,
    borderRadius: 5,
    padding: Platform.select({ android: 3, ios: 6 }),
    gap: 3,
  },
  replyText: {
    fontSize: 10,
    fontWeight: "600",
  },
  sentReplyBorder: {
    borderLeftColor: colors.white,
  },
  receiveReplyBorder: {
    borderLeftColor: colors.primaryColor,
  },
  sentColorText: {
    color: colors.primaryColor,
  },
  receiveColorText: {
    color: colors.white,
  },
  text: {
    fontSize: 11,
    fontWeight: "500",
  },
  sentTextColor: {
    color: colors.white,
  },
  receiveTextColor: {
    color: "black",
  },
});
