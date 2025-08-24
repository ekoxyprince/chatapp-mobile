import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  Platform,
  Image,
  TouchableOpacity,
} from "react-native";
import useFetch from "../hooks/useFetch";
import { useSelector } from "react-redux";
import { StateTypes } from "../store";
import colors from "../constants/colors";
import {
  Ionicons,
  AntDesign,
  Feather,
  MaterialIcons,
  FontAwesome6,
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as Sharing from "expo-sharing";

const MoreScreen: React.FC = () => {
  const token = useSelector((state: StateTypes) => state.auth.token);
  const { data, isFetched } = useFetch("/user/details", "user-details", token);
  const navigator = useNavigation();
  function handleNavigate(screen: string) {
    navigator.navigate(screen as never);
  }
  function shareWithFriends() {
    return Sharing.shareAsync("https://astrosoftng.com?test=true", {
      dialogTitle: "Share with people you know",
    });
  }
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.mainContainer}>
        <View style={styles.headerNav}>
          <Text style={styles.headerTitle}>More</Text>
        </View>
        <View style={styles.bodyStyle}>
          <TouchableOpacity style={styles.detailRow}>
            <View style={styles.details}>
              <View style={styles.imageContainer}>
                <Image style={styles.image} source={{ uri: data?.image }} />
              </View>
              {isFetched ? (
                <View style={styles.textWrapper}>
                  <Text style={styles.titleText}>
                    {data?.firstname} {data?.lastname}
                  </Text>
                  <Text style={styles.subTitle}>
                    {data?.phone.slice(0, 5) +
                      "-" +
                      data?.phone.slice(5, 9) +
                      "- " +
                      data?.phone.slice(9)}
                  </Text>
                </View>
              ) : null}
            </View>
          </TouchableOpacity>
          <View style={styles.linkWrapper}>
            <TouchableOpacity
              onPress={handleNavigate.bind(this, "Account")}
              style={styles.detailRow}
            >
              <View style={styles.details}>
                <View style={styles.iconContainer}>
                  <AntDesign name="user" size={28} color="black" />
                </View>
                <View style={styles.textWrapper}>
                  <Text style={styles.titleText}>Account</Text>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="chevron-forward" size={20} color="black" />
              </TouchableOpacity>
            </TouchableOpacity>
            <TouchableOpacity style={styles.detailRow}>
              <View style={styles.details}>
                <View style={styles.iconContainer}>
                  <Ionicons name="chatbubble-outline" size={28} color="black" />
                </View>
                <View style={styles.textWrapper}>
                  <Text style={styles.titleText}>Chats</Text>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="chevron-forward" size={20} color="black" />
              </TouchableOpacity>
            </TouchableOpacity>
            <TouchableOpacity style={styles.detailRow}>
              <View style={styles.details}>
                <View style={styles.iconContainer}>
                  <Feather name="sun" size={28} color="black" />
                </View>
                <View style={styles.textWrapper}>
                  <Text style={styles.titleText}>Appearance</Text>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="chevron-forward" size={20} color="black" />
              </TouchableOpacity>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleNavigate.bind(this, "Notification")}
              style={styles.detailRow}
            >
              <View style={styles.details}>
                <View style={styles.iconContainer}>
                  <Feather name="bell" size={24} color="black" />
                </View>
                <View style={styles.textWrapper}>
                  <Text style={styles.titleText}>Notifications</Text>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="chevron-forward" size={20} color="black" />
              </TouchableOpacity>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleNavigate.bind(this, "Privacy")}
              style={styles.detailRow}
            >
              <View style={styles.details}>
                <View style={styles.iconContainer}>
                  <MaterialIcons name="privacy-tip" size={28} color="black" />
                </View>
                <View style={styles.textWrapper}>
                  <Text style={styles.titleText}>Privacy</Text>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="chevron-forward" size={20} color="black" />
              </TouchableOpacity>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleNavigate.bind(this, "Help")}
              style={styles.detailRow}
            >
              <View style={styles.details}>
                <View style={styles.iconContainer}>
                  <Ionicons
                    name="help-circle-outline"
                    size={28}
                    color="black"
                  />
                </View>
                <View style={styles.textWrapper}>
                  <Text style={styles.titleText}>Help</Text>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="chevron-forward" size={20} color="black" />
              </TouchableOpacity>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={shareWithFriends}
              style={styles.detailRow}
            >
              <View style={styles.details}>
                <View style={styles.iconContainer}>
                  <FontAwesome6 name="envelope" size={24} color="black" />
                </View>
                <View style={styles.textWrapper}>
                  <Text style={styles.titleText}>Invite your friend</Text>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="chevron-forward" size={20} color="black" />
              </TouchableOpacity>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default MoreScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    marginTop: Platform.select({ ios: 0, android: 20 }),
  },
  mainContainer: {
    flex: 1,
    display: "flex",
    paddingTop: 10,
    gap: 20,
  },
  headerNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 30,
    paddingVertical: 10,
    backgroundColor: Platform.OS == "android" ? colors.nativeLightBg : "none",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "300",
  },
  bodyStyle: {
    flexDirection: "column",
    gap: 35,
    paddingHorizontal: 30,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 10,
  },
  details: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  imageContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.lighterGray,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 60,
  },
  textWrapper: {
    gap: 6,
  },
  titleText: {
    fontSize: 17.5,
    fontWeight: "400",
  },
  subTitle: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.statTextColor,
  },
  linkWrapper: {
    gap: 20,
  },
});
