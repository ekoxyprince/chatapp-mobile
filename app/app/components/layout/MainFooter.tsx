import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { PropsWithChildren } from "react";
import colors from "../../constants/colors";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
import { useNavigation } from "@react-navigation/native";

interface FooterProps extends PropsWithChildren {
  currentTab?: string;
}

const MainFooter = ({ currentTab }: FooterProps) => {
  const navigator = useNavigation();
  function handleRoute(route: string) {
    navigator.navigate(route as never);
  }
  return (
    <View style={styles.footer}>
      <TouchableOpacity onPress={handleRoute.bind(this, "Contacts")}>
        {currentTab !== "Contacts" ? (
          <AntDesign
            style={styles.iconStyle}
            name="addusergroup"
            size={24}
            color="black"
          />
        ) : (
          <View style={styles.activeContainer}>
            <Text>{currentTab}</Text>
            <Entypo name="dot-single" size={22} color="black" />
          </View>
        )}
      </TouchableOpacity>
      <TouchableOpacity onPress={handleRoute.bind(this, "Chats")}>
        {currentTab !== "Chats" ? (
          <Ionicons
            style={styles.iconStyle}
            name="chatbubble-outline"
            size={22}
            color="black"
          />
        ) : (
          <View style={styles.activeContainer}>
            <Text>{currentTab}</Text>
            <Entypo name="dot-single" size={24} color="black" />
          </View>
        )}
      </TouchableOpacity>
      <TouchableOpacity onPress={handleRoute.bind(this, "More")}>
        {currentTab !== "More" ? (
          <Entypo
            style={styles.iconStyle}
            name="dots-three-horizontal"
            size={24}
            color="black"
          />
        ) : (
          <View style={styles.activeContainer}>
            <Text>{currentTab}</Text>
            <Entypo name="dot-single" size={24} color="black" />
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};
export default MainFooter;
const styles = StyleSheet.create({
  footer: {
    width: "100%",
    height: 80,
    backgroundColor: colors.white,
    elevation: 20,
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 1, height: 0 },
    shadowRadius: 0.8,
    shadowOpacity: 0.8,
    paddingHorizontal: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconStyle: {
    fontSize: 36,
    fontWeight: "800",
  },
  activeContainer: {
    alignItems: "center",
  },
});
