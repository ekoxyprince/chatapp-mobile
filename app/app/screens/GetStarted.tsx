import { View, Text, StyleSheet, SafeAreaView, Image } from "react-native";
import { Dimensions } from "react-native";
import { PrimaryButton } from "../components/ui/Buttons";
import { useNavigation } from "@react-navigation/native";

const GetStarted: React.FC = () => {
  const navigator = useNavigation();
  function handlePress() {
    return navigator.navigate("Mobile Number" as never);
  }
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.mainContainer}>
        <View style={styles.imageContainer}>
          <Image
            style={styles.image}
            source={require("../../assets/Illustration.png")}
          />
        </View>
        <Text style={styles.introText}>
          Connect easily with your family and friends over countries
        </Text>
        <View style={styles.bottomContainer}>
          <Text style={styles.termsText}>Terms & Privacy Policy</Text>
          <PrimaryButton onPress={handlePress}>Start Messaging</PrimaryButton>
        </View>
      </View> 
    </SafeAreaView>
  );
};
const { width, height } = Dimensions.get("window");
export default GetStarted;
const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    display: "flex",
    paddingVertical: 60,
    paddingHorizontal: 30,
    gap: 20,
  },
  imageContainer: {
    width: width - 30 * 2,
    height: height / 2.5,
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "fill",
  },
  introText: {
    fontSize: 29,
    fontWeight: "400",
    textAlign: "center",
  },
  bottomContainer: {
    marginTop: "auto",
    gap: 15,
  },
  termsText: {
    fontSize: 16,
    textAlign: "center",
  },
});
