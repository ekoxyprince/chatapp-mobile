import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  TouchableOpacity,
  Pressable,
  Keyboard,
  FlatList,
  Image,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BackButton } from "../components/ui/Buttons";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import colors from "../constants/colors";
import ChatFooter from "../components/layout/ChatFooter";
import MessageCard from "../components/ui/MessageCard";
import { RootTypeParamList } from "../types/navigation";
import { MessageType } from "../types/chats";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import useFetch from "../hooks/useFetch";
import { useSelector } from "react-redux";
import { StateTypes } from "../store";
import RestApi from "../services/rest-api";
import socket from "../services/socket";
import { useFocusEffect } from "@react-navigation/native";
const request = new RestApi();

type ChatScreenProps = {
  route: RouteProp<RootTypeParamList, "Chat">;
  navigation: NativeStackNavigationProp<RootTypeParamList, "Chat">;
};

const ChatScreen: React.FC<ChatScreenProps> = ({ route }: ChatScreenProps) => {
  const token = useSelector((state: StateTypes) => state.auth.token);
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<MessageType[] | undefined>([]);
  const flatlistRef = useRef<FlatList | null>(null);
  const { data, refetch } = useFetch(
    `/chats/messages/${route.params.chatId}`,
    "messages",
    token
  );
  const insets = useSafeAreaInsets();
  const { data: user } = useFetch("/user/details", "user-details", token);
  useEffect(() => {
    socket.emit("joinRoom", {
      room: route.params.chatId,
      user: route.params.me,
    });
    socket.on("messageReceived", (resp) => {
      setMessages(resp);
      flatlistRef.current?.scrollToEnd({ animated: true });
    });
    socket.emit("readMessage", {
      conversationId: route.params.chatId,
      user: route.params.me,
    });
    return () => {
      socket.off("joinRoom");
    };
  }, [route.params.chatId, socket]);
  useEffect(() => {
    setMessages(data);
  }, [data]);
  function handleText(text: string) {
    setMessage(text);
  }
  function handleMessage() {
    if (message.length > 0) {
      socket.emit("newMessage", {
        conversationId: route.params.chatId,
        sender: user._id,
        message,
      });
      setMessage("");
    }
  }
  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.select({ ios: 0, android: 0 })}
    >
      <View
        style={[
          styles.mainContainer,
          { paddingTop: Platform.select({ ios: insets.top, android: 0 }) },
        ]}
      >
        <View style={styles.headerNav}>
          <View style={styles.titleContainer}>
            <BackButton />
            <View style={styles.profileContainer}>
              <View style={styles.profileImageContainer}>
                <Image
                  style={styles.profileImage}
                  source={{ uri: route.params.image }}
                />
              </View>
              <Text style={styles.headerTitle}>{route.params.user}</Text>
            </View>
          </View>
          <View style={styles.iconsWrapper}>
            <TouchableOpacity style={styles.iconContainer}>
              <MaterialIcons name="search" size={30} color="black" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconContainer}>
              <MaterialCommunityIcons name="menu" size={30} color="black" />
            </TouchableOpacity>
          </View>
        </View>
        <Pressable onPress={() => Keyboard.dismiss()} style={styles.body}>
          {data && user ? (
            <FlatList
              ref={flatlistRef}
              data={messages}
              renderItem={({ item }) => {
                return (
                  <MessageCard
                    id={item._id}
                    message={item.message}
                    sent={item.sender._id == user._id}
                    hasReply={item.isReply}
                    hasAttachment={item.hasAttachment}
                    user={item.sender.firstname}
                    time={new Date(item.updatedAt).toLocaleTimeString("en-NG", {
                      hour12: false,
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                    status={item.status}
                    reply={item.replied?.message}
                    repliedBy={item.replied?.sender.firstname}
                  />
                );
              }}
              keyExtractor={(item) => item._id}
            />
          ) : (
            <View style={styles.loaderWrapper}>
              <ActivityIndicator size={"large"} />
            </View>
          )}
        </Pressable>
        <ChatFooter
          onMessageChange={handleText}
          message={message}
          onSubmit={handleMessage}
        />
      </View>
    </KeyboardAvoidingView>
  );
};
const { height } = Dimensions.get("window");
export default ChatScreen;
const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    marginTop: Platform.select({ ios: 0, android: 20 }),
    marginBottom: 0,
  },
  container: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    paddingBottom: 0,
    marginBottom: 0,
  },
  headerNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: Platform.select({ ios: 10, android: 10 }),
    backgroundColor: Platform.OS == "android" ? colors.nativeLightBg : "none",
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  profileImageContainer: {
    width: 40,
    height: 40,
  },
  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "300",
  },
  iconsWrapper: {
    flexDirection: "row",
    gap: 15,
  },
  iconContainer: {
    position: "relative",
  },
  body: {
    flex: 1,
    backgroundColor: colors.lighterGray,
    // paddingBottom: height / 18,
  },
  loaderWrapper: {
    justifyContent: "center",
  },
});
