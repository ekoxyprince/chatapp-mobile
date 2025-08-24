import {
  View,
  StyleSheet,
  Pressable,
  Platform,
  Animated,
  useAnimatedValue,
  Dimensions,
  Alert,
} from "react-native";
import colors from "../constants/colors";
import { AntDesign, Entypo } from "@expo/vector-icons";
import * as LocalAuthentication from "expo-local-authentication";
import { useDispatch, UseDispatch } from "react-redux";
import { controlVerify } from "../store";

const LockScreen: React.FC = () => {
  const popAnim = useAnimatedValue(0.8);
  const dispatch = useDispatch();
  Animated.loop(
    Animated.sequence([
      Animated.timing(popAnim, {
        toValue: 1.2,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(popAnim, {
        toValue: 0.8,
        duration: 500,
        useNativeDriver: true,
      }),
    ])
  ).start();
  const scale = popAnim.interpolate({
    inputRange: [0.8, 1.2],
    outputRange: [0.8, 1.2],
  });
  async function handleBiometricsAuth() {
    const isAbleToUseBiometrics = await LocalAuthentication.hasHardwareAsync();
    const hasBiometricsEnrolled = await LocalAuthentication.isEnrolledAsync();
    if (isAbleToUseBiometrics && hasBiometricsEnrolled) {
      const result = await LocalAuthentication.authenticateAsync({
        fallbackLabel: "Use Passcode",
      });
      if (result.success) {
        dispatch(controlVerify({ set: true }));
      } else {
        Alert.alert("Error", "Login failed");
      }
    }
  }
  return (
    <View style={styles.screen}>
      <Pressable onPress={handleBiometricsAuth}>
        {Platform.OS == "ios" ? (
          <Animated.View style={{ transform: [{ scale }] }}>
            <AntDesign
              style={styles.iconStyle}
              name="scan1"
              size={24}
              color={colors.primaryColor}
            />
          </Animated.View>
        ) : (
          <Animated.View style={{ transform: [{ scale }] }}>
            <Entypo
              style={styles.iconStyle}
              name="fingerprint"
              size={24}
              color={colors.primaryColor}
            />
          </Animated.View>
        )}
      </Pressable>
    </View>
  );
};
export default LockScreen;
const { height } = Dimensions.get("window");
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    height,
    backgroundColor: colors.primaryTransparent,
  },
  iconStyle: {
    fontSize: 60,
    fontWeight: "400",
  },
  animatedContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    transform: [{ scale: 0.8 }],
  },
});
