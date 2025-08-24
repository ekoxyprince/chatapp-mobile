import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  Keyboard,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import colors from "../constants/colors";
import { BackButton } from "../components/ui/Buttons";
import { AntDesign } from "@expo/vector-icons";
import { BorderedButton } from "../components/ui/Buttons";
import { FlatList } from "react-native";
import RequestCard from "../components/ui/RequestCard";
import { useToast } from "react-native-toast-notifications";
import useFetch from "../hooks/useFetch";
import { useSelector } from "react-redux";
import { StateTypes } from "../store";
import RestApi from "../services/rest-api";
const request = new RestApi();

const AddScreen: React.FC = () => {
  const token = useSelector((state: StateTypes) => state.auth.token);
  const { data, isFetching, refetch } = useFetch(
    "/user/details",
    "user-details",
    token
  );
  const [message, setMessage] = useState<string>("");
  const [isError, setIsError] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>("");
  const toast = useToast();
  async function handleChange(text: string) {
    setIsError(false);
    setMessage("");
    if (text.length > 0) {
      try {
        const resp = await request.fetch(`/user/request/${text}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setMessage(resp.data.firstname + " " + resp.data.lastname);
        setPhone(resp.data.phone);
      } catch (error) {
        const err = error as Error;
        setIsError(true);
        setMessage(err.message);
      }
    }
  }
  async function handleRequest() {
    if (!isError && phone.length > 0) {
      const reaction = toast.show("adding...");
      try {
        const resp = await request.post(
          `/user/add/${phone}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        toast.update(reaction, resp.message, { type: "success" });
      } catch (error) {
        const err = error as Error;
        toast.update(reaction, err.message, { type: "danger" });
      }
    }
  }
  async function handleApprove(phone: string) {
    try {
      await request.patch(
        `/user/request/${phone}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      refetch();
    } catch (error) {
      const err: Error = error as Error;
      toast.show(err.message, { type: "danger" });
    }
  }
  async function handleDecline(phone: string) {
    try {
      await request.delete(`/user/request/${phone}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      refetch();
    } catch (error) {
      const err: Error = error as Error;
      toast.show(err.message, { type: "danger" });
    }
  }
  function handleRefresh() {
    setRefreshing(true);
    try {
      refetch();
    } finally {
      setRefreshing(false);
    }
  }
  return (
    <SafeAreaView style={styles.screen}>
      <Pressable style={styles.screen} onPress={() => Keyboard.dismiss()}>
        <View style={styles.mainContainer}>
          <View style={styles.headerNav}>
            <View style={styles.headerCont}>
              <BackButton />
              <Text style={styles.headerTitle}>Add Contact</Text>
            </View>
          </View>
          <View style={styles.body}>
            <View style={styles.addSection}>
              <Text style={styles.addTitleText}>Add New Contact</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Phone Number</Text>
                <TextInput
                  style={styles.input}
                  onChangeText={handleChange}
                  placeholder="+234 90 1234-5678"
                />
                <Text
                  style={[
                    styles.msgStyle,
                    isError ? styles.error : styles.success,
                  ]}
                >
                  {message}
                </Text>
                <AntDesign
                  style={styles.inputIcon}
                  name="phone"
                  size={24}
                  color="black"
                />
              </View>
              <View style={styles.buttonContainer}>
                <BorderedButton onPress={handleRequest}>
                  <AntDesign
                    name="plus"
                    size={20}
                    color={colors.primaryColor}
                  />
                  <Text style={styles.buttonText}>Add Contact</Text>
                </BorderedButton>
              </View>
            </View>
            <View style={styles.requestContainer}>
              <View style={styles.titleWrapper}>
                <TouchableOpacity style={styles.rule}></TouchableOpacity>
                <Text style={styles.requestTitleText}>
                  View Contact Requests
                </Text>
              </View>
              {isFetching ? (
                <View style={styles.spinner}>
                  <ActivityIndicator
                    size={"large"}
                    color={colors.shadowColor}
                  />
                </View>
              ) : (
                <FlatList
                  data={data.friendRequests}
                  style={styles.requestWrapper}
                  renderItem={({ item }) => (
                    <RequestCard
                      name={item.user.firstname + " " + item.user.lastname}
                      text={item.user.phone}
                      image={item.user.image}
                      onApprove={handleApprove.bind(this, item.user.phone)}
                      onDecline={handleDecline.bind(this, item.user.phone)}
                    />
                  )}
                  refreshing={refreshing}
                  onRefresh={handleRefresh}
                />
              )}
            </View>
          </View>
        </View>
      </Pressable>
    </SafeAreaView>
  );
};

export default AddScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    marginTop: Platform.select({ ios: 0, android: 10 }),
  },
  mainContainer: {
    flex: 1,
    display: "flex",
    paddingTop: 10,
    gap: 38,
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
  body: {
    flex: 1,
    gap: 20,
  },
  addSection: {
    gap: 25,
    paddingHorizontal: 20,
  },
  addTitleText: {
    fontSize: 21,
    fontWeight: "400",
    textTransform: "uppercase",
  },
  inputContainer: {
    width: "100%",
    height: 60,
    position: "relative",
  },
  input: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.shadowColor,
    paddingHorizontal: 30,
  },
  inputIcon: {
    position: "absolute",
    top: "25%",
    left: 5,
  },
  label: {
    position: "absolute",
    fontSize: 12,
    top: -10,
    left: 10,
    backgroundColor: colors.nativeLightBg,
    zIndex: 100,
    padding: 2,
  },
  buttonContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: colors.primaryColor,
  },
  requestContainer: {
    flex: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    elevation: 2,
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 0.8,
    shadowOpacity: 0.8,
    backgroundColor: colors.primaryTransparent,
    paddingVertical: 10,
    gap: 15,
  },
  titleWrapper: {
    alignItems: "center",
    gap: 10,
    padding: 10,
  },
  rule: {
    width: 140,
    height: 6,
    backgroundColor: colors.darkerShadowColor,
    borderRadius: 30,
  },
  requestTitleText: {
    fontSize: 18,
    color: colors.primaryColor,
    fontWeight: "500",
  },
  requestWrapper: {
    flex: 1,
    paddingHorizontal: 20,
  },
  spinner: {
    justifyContent: "center",
  },
  msgStyle: {
    fontSize: 10.5,
    textAlign: "right",
    fontWeight: "400",
    marginRight: 10,
  },
  error: {
    color: "red",
  },
  success: {
    color: "green",
  },
});
