import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  StyleProp,
  TextStyle,
} from "react-native";
import colors from "../../constants/colors";
import ImageCard from "./ImageCard";
import { Octicons } from "@expo/vector-icons";

interface ConvoCardProps {
  name: string;
  text: string;
  image: string;
  style?: StyleProp<TextStyle>;
  onPress?: () => void;
}
const ConvoCard: React.FC<ConvoCardProps> = ({
  name,
  text,
  image,
  style,
  onPress,
}: ConvoCardProps) => {
  return (
    <TouchableOpacity style={[styles.container, style]}>
      <ImageCard isOnline={false} postedStatus={false} url={image} />
      <View style={styles.textContainer}>
        <Text style={styles.titleText}>{name}</Text>
        <Text style={styles.statusText}>{text}</Text>
      </View>
      <View style={styles.chatInfo}>
        <TouchableOpacity onPress={onPress}>
          <Octicons
            name="comment-discussion"
            size={28}
            color={colors.primaryColor}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};
export default ConvoCard;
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
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: 100,
    gap: 10,
  },
  lastChat: {
    fontSize: 11,
    fontWeight: "500",
    color: colors.darkerShadowColor,
  },
});
