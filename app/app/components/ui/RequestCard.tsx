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
import { Ionicons } from "@expo/vector-icons";

interface RequestCardProps {
  name: string;
  text: string;
  image: string;
  style?: StyleProp<TextStyle>;
  onPress?: () => void;
  onApprove?: () => void;
  onDecline?: () => void;
}
const RequestCard: React.FC<RequestCardProps> = ({
  name,
  text,
  image,
  style,
  onApprove,
  onPress,
  onDecline,
}: RequestCardProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, style]}>
      <ImageCard isOnline={false} postedStatus={false} url={image} />
      <View style={styles.textContainer}>
        <Text style={styles.titleText}>{name}</Text>
        <Text style={styles.statusText}>{text}</Text>
      </View>
      <View style={styles.chatInfo}>
        <TouchableOpacity onPress={onApprove}>
          <Ionicons name="person-add" size={24} color={colors.primaryColor} />
        </TouchableOpacity>
        <TouchableOpacity onPress={onDecline}>
          <Ionicons name="person-remove" size={24} color="red" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};
export default RequestCard;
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
