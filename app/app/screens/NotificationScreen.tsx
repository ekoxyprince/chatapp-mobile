import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Platform,
  Switch,
} from "react-native";
import { BackButton } from "../components/ui/Buttons";
import colors from "../constants/colors";
import { useToast } from "react-native-toast-notifications";
import useFetch from "../hooks/useFetch";
import { useSelector } from "react-redux";
import { StateTypes } from "../store";
import RestApi from "../services/rest-api";
const request = new RestApi();

const NotificationScreen: React.FC = () => {
  const token = useSelector((state: StateTypes) => state.auth.token);
  const { data, refetch } = useFetch("/user/details", "user-details", token);
  const [emailNotify, setEmailNotify] = useState<boolean>(
    data?.enabledEmailNotification
  );
  const [pushNotify, setPushNotify] = useState<boolean>(
    data?.enabledPushNotification
  );
  const toast = useToast();
  function updateNotification(type: string) {
    const data =
      type == "email"
        ? {
            enabledEmailNotification: !emailNotify,
          }
        : {
            enabledPushNotification: !pushNotify,
          };
    return request
      .patch("/user/details", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        refetch();
        switch (type) {
          case "email":
            setEmailNotify((prev) => {
              return !prev;
            });
            break;
          case "push":
            setPushNotify((prev) => {
              return !prev;
            });
            break;
          default:
            break;
        }
      })
      .catch((error) => {
        toast.show(error.message, { type: "danger" });
      });
  }
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <BackButton />
          <Text style={styles.headerText}>Notifications</Text>
        </View>
        <View style={styles.body}>
          <View style={styles.wrapper}>
            <Text style={styles.text}>Email Notification</Text>
            <Switch
              trackColor={{ false: "#767577", true: colors.primaryTransparent }}
              thumbColor={emailNotify ? colors.primaryColor : "#f4f3f4"}
              value={emailNotify}
              onValueChange={updateNotification.bind(this, "email")}
            />
          </View>
          <View style={styles.wrapper}>
            <Text style={styles.text}>Push Notification</Text>
            <Switch
              trackColor={{ false: "#767577", true: colors.primaryTransparent }}
              thumbColor={pushNotify ? colors.primaryColor : "#f4f3f4"}
              value={pushNotify}
              onValueChange={updateNotification.bind(this, "push")}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default NotificationScreen;
const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    display: "flex",
    gap: Platform.select({ ios: 38, android: 30 }),
    paddingHorizontal: 20,
    paddingTop: Platform.select({ ios: 10, android: 45 }),
  },
  headerContainer: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  headerText: {
    fontSize: 17,
    fontWeight: "400",
  },
  body: {
    flex: 1,
    gap: 10,
    padding: 5,
  },
  wrapper: {
    backgroundColor: colors.white,
    borderRadius: 20,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 10,
    paddingVertical: Platform.select({ ios: 10, android: 0 }),
  },
  text: {
    fontSize: 16,
    fontWeight: "400",
  },
});
