import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Platform,
  TextInput,
  Pressable,
} from "react-native";
import { BackButton, TransparentButton } from "../components/ui/Buttons";
import { useRef, useState } from "react";
import Dot from "../components/ui/Dot";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { StateTypes } from "../store";
import colors from "../constants/colors";
import RestApi from "../services/rest-api";
import { useToast } from "react-native-toast-notifications";
const restApi = new RestApi();

const VerifyPhone: React.FC = () => {
  const inputRef = useRef<TextInput>(null);
  const toast = useToast();
  const navigator = useNavigation();
  const [input, setInput] = useState<string>("");
  const phone = useSelector((state: StateTypes) => state.phone.no);
  const code = useSelector((state: StateTypes) => state.phone.code);
  const [error, setError] = useState({ isTrue: false, value: "" });
  async function handleSave() {
    const reaction = toast.show("sending...");
    try {
      const response = await restApi.post("/auth/verify", {
        phone: code + phone,
      });
      toast.update(reaction, "Code sent", { type: "success" });
    } catch (error) {
      const err = error as Error;
      setError((prev) => {
        return { isTrue: true, value: err.message };
      });
    }
  }
  async function handleVerify(otp: string) {
    setError({ isTrue: false, value: "" });
    try {
      await restApi.patch("/auth/verify", {
        phone: code + phone,
        otp: otp,
      });
      navigator.navigate("Profile Setup" as never);
    } catch (error) {
      const err = error as Error;
      toast.show(err.message, { type: "danger" });
      setError((prev) => {
        return { isTrue: true, value: err.message };
      });
    }
  }
  function handleFocus() {
    if (inputRef.current) inputRef.current?.focus();
  }
  async function handleInput(text: string) {
    setInput(text);
    if (text.length == 4) {
      await handleVerify(text);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.mainContainer}>
        <BackButton />
        <View style={styles.titleContainer}>
          <Text style={styles.mainText}>Enter Code</Text>
          <Text style={styles.followText}>
            We have sent you an SMS with the code to{" "}
            {code +
              " " +
              phone.slice(0, 3) +
              "-" +
              phone.slice(3, 6) +
              "-" +
              phone.slice(6)}
          </Text>
        </View>
        <Pressable onPress={handleFocus}>
          <View>
            <View style={styles.inputContainer}>
              <Text style={styles.inputText}>
                {input.split("")[0] || <Dot />}
              </Text>
              <Text style={styles.inputText}>
                {input.split("")[1] || <Dot />}
              </Text>
              <Text style={styles.inputText}>
                {input.split("")[2] || <Dot />}
              </Text>
              <Text style={styles.inputText}>
                {input.split("")[3] || <Dot />}
              </Text>
            </View>
            {error.isTrue ? (
              <Text style={styles.error}>{error.value}</Text>
            ) : null}
          </View>
          <TextInput
            style={styles.mainInput}
            placeholder="text"
            ref={inputRef}
            maxLength={4}
            autoFocus={true}
            onChangeText={handleInput}
            keyboardType={"numeric"}
            onFocus={handleFocus}
          />
        </Pressable>
        <View>
          <TransparentButton onPress={handleSave}>
            Resend Code
          </TransparentButton>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default VerifyPhone;
const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    display: "flex",
    gap: Platform.select({ ios: 68, android: 50 }),
    paddingHorizontal: 20,
    paddingTop: Platform.select({ ios: 10, android: 45 }),
  },
  titleContainer: {
    gap: 10,
  },
  mainText: {
    fontSize: 25,
    fontWeight: "400",
    textAlign: "center",
  },
  followText: {
    fontSize: Platform.select({ ios: 18, android: 16 }),
    fontWeight: "200",
    textAlign: "center",
    lineHeight: 40,
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 30,
  },
  inputText: {
    fontSize: 25,
  },
  mainInput: {
    width: Platform.select({ ios: 1, android: 1 }),
    height: Platform.select({ ios: 1, android: 1 }),
    display: Platform.select({ ios: "none", android: "flex" }),
  },
  error: {
    color: colors.errorColor,
    fontSize: 12,
    fontWeight: "400",
  },
});
