import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Pressable,
  Platform,
  ImageBackground,
  Dimensions,
  Image,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { BackButton } from "../components/ui/Buttons";
import { AntDesign, Fontisto, FontAwesome } from "@expo/vector-icons";
import colors from "../constants/colors";
import useFetch from "../hooks/useFetch";
import { useSelector } from "react-redux";
import { StateTypes } from "../store";
import { useNavigation } from "@react-navigation/native";

const AccountScreen: React.FC = () => {
  const token = useSelector((state: StateTypes) => state.auth.token);
  const { data, isFetching, isFetched } = useFetch(
    "/user/details",
    "user-details",
    token
  );
  const navigator = useNavigation();
  function handleNavigate(screen: string) {
    navigator.navigate(screen as never);
  }
  return (
    <SafeAreaView style={styles.screen}>
      <Pressable style={styles.screen}>
        <View style={styles.mainContainer}>
          <View style={styles.headerNav}>
            <View style={styles.headerCont}>
              <BackButton />
              <Text style={styles.headerTitle}>Account</Text>
            </View>
          </View>
          <View style={styles.body}>
            <ImageBackground
              source={require("../../assets/images/cover.jpg")}
              resizeMode={"cover"}
              style={styles.imageScreenStyle}
            >
              <View style={styles.imageContainer}>
                {isFetching ? (
                  <ActivityIndicator
                    size={"large"}
                    color={colors.shadowColor}
                  />
                ) : (
                  <Image style={styles.image} source={{ uri: data.image }} />
                )}
              </View>
            </ImageBackground>
            <View style={styles.content}>
              {isFetched ? (
                <View style={styles.infoTitleHeaderWrapper}>
                  <View style={styles.infoTitleWrapper}>
                    <Text style={styles.infoTitleHeaderText}>
                      {data.firstname} {data.lastname}
                    </Text>
                    <Text style={styles.infoTitleSubText}>{data.phone}</Text>
                  </View>
                  <TouchableOpacity onPress={handleNavigate.bind(this, "Edit")}>
                    <AntDesign name="edit" size={24} color="black" />
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
            <View style={styles.infoContainer}>
              <View style={styles.infoWrapper}>
                <Fontisto name="person" size={24} color="black" />
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    value={data?.firstname + " " + data?.lastname}
                    readOnly={true}
                  />
                </View>
              </View>
              <View style={styles.infoWrapper}>
                <FontAwesome name="phone" size={24} color="black" />
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    value={data?.phone}
                    readOnly={true}
                  />
                </View>
              </View>
              <View style={styles.infoWrapper}>
                <FontAwesome name="flag" size={24} color="black" />
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    value={data?.country}
                    readOnly={true}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>
      </Pressable>
    </SafeAreaView>
  );
};
const { width, height } = Dimensions.get("window");
export default AccountScreen;
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    marginTop: Platform.select({ ios: 0, android: 10 }),
  },
  mainContainer: {
    flex: 1,
    display: "flex",
    paddingTop: 10,
    gap: 10,
  },
  headerNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: Platform.OS == "android" ? colors.nativeLightBg : "none",
  },
  headerCont: {
    flexDirection: "row",
    gap: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "300",
  },
  imageScreenStyle: {
    width: "100%",
    height: height / 4,
    position: "relative",
  },
  body: {
    flex: 1,
    gap: 20,
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.statTextColor,
    overflow: "hidden",
    position: "absolute",
    bottom: 0,
    marginBottom: -40,
    left: 18,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  content: {
    marginTop: 20,
    padding: 12,
    gap: 10,
  },
  infoTitleWrapper: {
    gap: 5,
  },
  infoTitleHeaderWrapper: {
    flexDirection: "row",
    gap: 10,
  },
  infoTitleHeaderText: {
    fontSize: 22,
    fontWeight: "600",
  },
  infoTitleSubText: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.statTextColor,
  },
  infoContainer: {
    padding: 10,
    paddingHorizontal: 12,
    margin: 5,
    gap: 30,
  },
  infoWrapper: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  inputWrapper: {
    flex: 1,
    height: 40,
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    borderBottomColor: colors.shadowColor,
    borderBottomWidth: 2,
    fontSize: 16,
  },
});
