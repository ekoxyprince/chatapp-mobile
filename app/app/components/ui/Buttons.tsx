import {
  TouchableOpacity,
  StyleSheet,
  Text,
  Button,
  View,
  ViewStyle,
} from "react-native";
import colors from "../../constants/colors";
import { PropsWithChildren } from "react";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";

interface ButtonProps extends PropsWithChildren {
  onPress?: () => void;
  style?: ViewStyle;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  onPress,
  children,
}: ButtonProps) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.textContent}>{children}</Text>
    </TouchableOpacity>
  );
};

export const BackButton: React.FC<ButtonProps> = ({
  children,
}: ButtonProps) => {
  const navigator = useNavigation();
  function handleBackPress() {
    return navigator.goBack();
  }
  return (
    <TouchableOpacity style={styles.backBtn} onPress={handleBackPress}>
      <Ionicons name="chevron-back" size={28} color="black" />
    </TouchableOpacity>
  );
};

export const TransparentButton: React.FC<ButtonProps> = ({
  children,
  onPress,
}: ButtonProps) => {
  return (
    <TouchableOpacity style={styles.transparentContainer} onPress={onPress}>
      <Text style={styles.transparentButtonText}>{children}</Text>
    </TouchableOpacity>
  );
};
export const StatusButton: React.FC<ButtonProps> = ({ children }) => {
  return (
    <View style={styles.statusContainer}>
      <View style={styles.imageContainer}>
        <View style={styles.image}>
          <TouchableOpacity>
            <Feather name="plus" size={24} color="black" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export const BorderedButton: React.FC<ButtonProps> = ({
  onPress,
  children,
  style,
}: ButtonProps) => {
  return (
    <TouchableOpacity style={styles.borderedContainer} onPress={onPress}>
      <Text style={[styles.textContent, style]}>{children}</Text>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
    paddingVertical: 20,
    backgroundColor: colors.primaryColor,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },
  borderedContainer: {
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderColor: colors.primaryColor,
    borderWidth: 2,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },
  transparentContainer: {
    paddingHorizontal: 30,
    paddingVertical: 20,
    backgroundColor: "transparent",
    borderRadius: 35,
  },
  textContent: {
    color: colors.white,
    textAlign: "center",
    textTransform: "capitalize",
    fontSize: 17,
  },
  transparentButtonText: {
    color: colors.primaryColor,
    textAlign: "center",
    textTransform: "capitalize",
    fontSize: 17,
  },
  backBtn: {
    alignSelf: "center",
  },
  statusContainer: {
    width: 75,
    height: 75,
    borderRadius: 18,
    backgroundColor: colors.darkerShadowColor,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    width: 70,
    height: 70,
    borderRadius: 16,
    backgroundColor: colors.lightBg,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 65,
    height: 65,
    borderRadius: 14,
    backgroundColor: colors.shadowColor,
    justifyContent: "center",
    alignItems: "center",
  },
});
