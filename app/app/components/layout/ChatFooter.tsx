import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  TextInput,
} from "react-native";
import colors from "../../constants/colors";
import { AntDesign, Feather, FontAwesome } from "@expo/vector-icons";
interface ChatFooterProps {
  message: string;
  onMessageChange(text: string): void;
  onSubmit(): void;
}

const ChatFooter: React.FC<ChatFooterProps> = ({
  message,
  onMessageChange,
  onSubmit,
}) => {
  function handleTextChange(text: string) {
    onMessageChange(text);
  }
  return (
    <View style={styles.footer}>
      <TouchableOpacity style={styles.iconWrapper}>
        <AntDesign name="plus" size={24} color={colors.statTextColor} />
      </TouchableOpacity>
      <View style={styles.inputWrapper}>
        <TextInput
          onChangeText={handleTextChange}
          style={styles.input}
          value={message}
        />
      </View>
      <TouchableOpacity onPress={onSubmit} style={styles.iconWrapper}>
        <FontAwesome name="send" size={24} color={colors.primaryColor} />
      </TouchableOpacity>
    </View>
  );
};
export default ChatFooter;
const { height } = Dimensions.get("window");
const styles = StyleSheet.create({
  footer: {
    width: "100%",
    minHeight: height / 10,
    backgroundColor: colors.white,
    elevation: 20,
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 1, height: 0 },
    shadowRadius: 0.8,
    shadowOpacity: 0.8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 0,
    // position: "absolute",
    // bottom: 0,
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrapper: {
    width: 45,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  inputWrapper: {
    flex: 1,
    height: 45,
  },
  input: {
    width: "100%",
    height: "100%",
    backgroundColor: colors.lighterGray,
    borderRadius: 10,
    paddingHorizontal: 10,
  },
});
