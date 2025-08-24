import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
  FlatList,
  Keyboard,
  Pressable,
  ActivityIndicator,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import colors from "../constants/colors";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { StatusButton } from "../components/ui/Buttons";
import users from "../constants/users";
import ImageCard from "../components/ui/ImageCard";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import ContactCard from "../components/ui/ContactCard";
import { useEffect, useState } from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootTypeParamList } from "../types/navigation";
import ChatType, { ParticipantType } from "../types/chats";
import useFetch from "../hooks/useFetch";
import { useSelector } from "react-redux";
import { StateTypes } from "../store";
import socket from "../services/socket";
import { SheetManager } from "react-native-actions-sheet";

type ChatProp = { user: string; chatId: string; image?: string; me?: string };
type ChatsScreenProps = {
  navigation: NativeStackNavigationProp<RootTypeParamList, "Chats">;
};
const ChatsScreen: React.FC<ChatsScreenProps> = ({
  navigation,
}: ChatsScreenProps) => {
  const token = useSelector((state: StateTypes) => state.auth.token);
  const { data, refetch } = useFetch("/chats", "chats", token);
  const { data: user } = useFetch("/user/details", "user-details", token);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [conversations, setConversations] = useState<ChatType[] | undefined>(
    []
  );
  function navigate(chat: ChatProp) {
    navigation.navigate("Chat", chat);
  }
  useEffect(() => {
    socket.on("updateConversation", (e) => {
      socket.emit("changes", token);
    });
    socket.on("updateUserConversations", (data) => {
      setConversations(data);
    });
    return () => {
      // socket.off("newMessage");
    };
  }, [socket]);
  useEffect(() => {
    setConversations(data);
  }, [data]);
  function handleRefresh() {
    setRefreshing(true);
    try {
      refetch();
    } finally {
      setRefreshing(false);
    }
  }
  function handleSheet() {
    SheetManager.show("chat-sheet", {
      payload: {
        value: user.contacts,
        navigator: navigation,
      },
    });
  }
  function handleSearch(text: string) {
    if (data && text.length > 0) {
      const sortedConversations: ChatType[] = data!.filter((p: ChatType) =>
        p.participants
          .find((u) => u.user._id != user._id)
          ?.user.firstname.split(" ")[0]
          .includes(text)
      );
      setConversations(sortedConversations);
    } else {
      setConversations(data);
    }
  }
  return (
    <SafeAreaView style={styles.screen}>
      <Pressable
        style={styles.mainContainer}
        onPress={() => Keyboard.dismiss()}
      >
        <View style={styles.headerNav}>
          <Text style={styles.headerTitle}>Chats</Text>
          <View style={styles.iconsWrapper}>
            <TouchableOpacity
              onPress={handleSheet}
              style={styles.iconContainer}
            >
              <MaterialCommunityIcons
                name="message-outline"
                size={24}
                color="black"
              />
              <MaterialIcons
                style={styles.iconAdd}
                name="add"
                size={24}
                color="black"
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconContainer}>
              <MaterialCommunityIcons name="menu" size={24} color="black" />
              <MaterialIcons
                style={styles.tickIcon}
                name="check"
                size={18}
                color="black"
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.storyContainer}>
          <StatusButton />
          <FlatList
            data={users.filter((u) => u.postedStatus == true)}
            horizontal
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
              <ImageCard
                isOnline={item.isOnline}
                postedStatus={item.postedStatus}
                url={item.image}
              />
            )}
            ItemSeparatorComponent={() => (
              <View style={styles.itemSeperatorStyle}></View>
            )}
          />
        </View>
        <View style={styles.chatContainer}>
          <View style={styles.inputContainer}>
            <TextInput
              onChangeText={handleSearch}
              style={styles.input}
              placeholder="Search"
            />
            <EvilIcons
              style={styles.searchIcon}
              name="search"
              size={30}
              color="black"
            />
          </View>
          {conversations && user ? (
            <FlatList
              data={conversations}
              renderItem={({ item }) => {
                const participant = item.participants.find(
                  (p) => p.user._id != user._id
                );
                const me = item.participants.find(
                  (p) => p.user._id == user._id
                );
                return (
                  <ContactCard
                    onPress={navigate.bind(this, {
                      user:
                        participant?.user.firstname +
                        " " +
                        participant?.user.lastname,
                      image: participant?.user.image!,
                      chatId: item._id,
                      me: me?.user._id,
                    })}
                    style={styles.chatStyle}
                    image={participant?.user.image!}
                    name={
                      participant?.user.firstname +
                      " " +
                      participant?.user.lastname
                    }
                    text={item.lastMessage?.message || ""}
                    isOnline={participant?.user.isOnline!}
                    isChat={true}
                    postedStatus={participant?.user.stories!.length! > 0}
                    lastChatPeriod={new Date(item.updatedAt).toLocaleTimeString(
                      "en-NG",
                      {
                        hour12: false,
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )}
                    unreadCount={me?.unreadCount}
                  />
                );
              }}
              refreshing={refreshing}
              onRefresh={handleRefresh}
            />
          ) : (
            <View style={styles.loaderWrapper}>
              <ActivityIndicator size={"large"} />
            </View>
          )}
        </View>
      </Pressable>
    </SafeAreaView>
  );
};
export default ChatsScreen;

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
    alignItems: "center",
    paddingHorizontal: 30,
    paddingVertical: 10,
    backgroundColor: Platform.OS == "android" ? colors.nativeLightBg : "none",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "300",
  },
  iconsWrapper: {
    flexDirection: "row",
    gap: 15,
  },
  iconContainer: {
    position: "relative",
  },
  iconAdd: {
    position: "absolute",
    top: 0,
    right: 0,
    fontSize: 13,
    backgroundColor: colors.lightBg,
    fontWeight: "900",
  },
  tickIcon: {
    position: "absolute",
    bottom: 0,
    right: -4,
  },
  storyContainer: {
    width: "100%",
    height: "auto",
    paddingVertical: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    borderBottomColor: colors.shadowColor,
    borderBottomWidth: 1,
    gap: 10,
  },
  itemSeperatorStyle: {
    width: 10,
  },
  chatContainer: {
    width: "100%",
    height: "100%",
    gap: 15,
    paddingHorizontal: 20,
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
  loaderWrapper: {
    justifyContent: "center",
  },
});
