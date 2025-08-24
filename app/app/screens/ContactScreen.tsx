import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Pressable,
  Keyboard,
  FlatList,
  Platform,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import colors from "../constants/colors";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import ContactCard from "../components/ui/ContactCard";
import { DateTime } from "luxon";
import { useNavigation } from "@react-navigation/native";
import useFetch from "../hooks/useFetch";
import { useSelector } from "react-redux";
import { StateTypes } from "../store";
import RestApi from "../services/rest-api";
import { useState, useEffect } from "react";
import { ContactType } from "../types/users";
import socket from "../services/socket";
const request = new RestApi();

const ContactScreen: React.FC = () => {
  const token = useSelector((state: StateTypes) => state.auth.token);
  const { data, isFetched, refetch } = useFetch(
    "/user/details",
    "user-details",
    token
  );
  const [contacts, setContacts] = useState<ContactType[] | undefined>([]);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const navigator = useNavigation();
  function handleSearch(text: string) {
    if (data?.contacts && text.length > 0) {
      const sortedContacts: ContactType[] = data.contacts!.filter(
        (c: ContactType) => c.user.firstname.includes(text.split(" ")[0])
      );
      setContacts(sortedContacts);
    } else {
      setContacts(data?.contacts);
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
  useEffect(() => {
    socket.on("updateDetails", (data) => {
      setContacts(data?.contacts);
    });
    setContacts(data?.contacts);
  }, [data]);
  return (
    <SafeAreaView style={styles.screen}>
      <Pressable style={styles.screen} onPress={() => Keyboard.dismiss()}>
        <View style={styles.mainContainer}>
          <View style={styles.headerNav}>
            <Text style={styles.headerTitle}>Contacts</Text>
            <TouchableOpacity
              onPress={() => navigator.navigate("Add" as never)}
            >
              <Feather name="plus" size={24} color="black" />
            </TouchableOpacity>
          </View>
          <View style={styles.contents}>
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  onChangeText={handleSearch}
                  placeholder="Search"
                />
                <EvilIcons
                  style={styles.searchIcon}
                  name="search"
                  size={30}
                  color="black"
                />
              </View>
            </View>
            {isFetched && (
              <FlatList
                data={contacts}
                style={styles.contactWrapper}
                renderItem={({ item }) => (
                  <ContactCard
                    name={item.user.firstname + " " + item.user.lastname}
                    isOnline={item.user.isOnline}
                    text={
                      item.user.isOnline
                        ? item.user.status
                        : "Last active " +
                          DateTime.fromISO(
                            item.user.updatedAt as any
                          ).toRelative()
                    }
                    status={item.user.status}
                    postedStatus={item.user.stories.length > 0}
                    image={item.user.image}
                  />
                )}
                refreshing={refreshing}
                onRefresh={handleRefresh}
              />
            )}
          </View>
        </View>
      </Pressable>
    </SafeAreaView>
  );
};
export default ContactScreen;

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
    paddingHorizontal: 30,
    paddingVertical: 10,
    backgroundColor: Platform.OS == "android" ? colors.nativeLightBg : "none",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "300",
  },
  contents: {
    gap: 15,
    flex: 1,
  },
  inputWrapper: {
    paddingHorizontal: 30,
  },
  inputContainer: {
    width: "100%",
    height: 50,
    position: "relative",
  },
  input: {
    width: "100%",
    height: "100%",
    backgroundColor: colors.lighterGray,
    borderRadius: 10,
    paddingHorizontal: 45,
  },
  searchIcon: {
    position: "absolute",
    top: "25%",
    left: 5,
  },
  chatStyle: {
    borderBottomColor: "transparent",
    borderBottomWidth: 0,
  },
  contactWrapper: {
    flex: 1,
    paddingHorizontal: 30,
  },
});
