import { SafeAreaView, View, Text, Platform, StyleSheet } from "react-native";
import { BackButton } from "../components/ui/Buttons";
import { WebView } from "react-native-webview";

const HelpScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <BackButton />
          <Text style={styles.headerText}>Help Center</Text>
        </View>
        <View style={styles.body}>
          <WebView
            source={{
              uri: "https://tawk.to/chat/6727ebb92480f5b4f5982462/1ibpv1jei",
            }}
            startInLoadingState={true}
            style={styles.body}
            key={"support@key"}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};
export default HelpScreen;
const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    display: "flex",
    gap: Platform.select({ ios: 28, android: 20 }),
    paddingTop: Platform.select({ ios: 10, android: 45 }),
  },
  headerContainer: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  headerText: {
    fontSize: 17,
    fontWeight: "400",
  },
  body: {
    flex: 1,
  },
});
