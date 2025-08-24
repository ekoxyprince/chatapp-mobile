import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import GetStarted from "./screens/GetStarted";
import MobileNumber from "./screens/MobileNumber";
import VerifyPhone from "./screens/VerifyPhone";
import ProfileSetup from "./screens/ProfileSetup";
import ContactScreen from "./screens/ContactScreen";
import MainFooter from "./components/layout/MainFooter";
import ChatsScreen from "./screens/ChatsScreen";
import ChatScreen from "./screens/ChatScreen";
import MoreScreen from "./screens/MoreScreen";
import AddScreen from "./screens/AddScreen";
import AccountScreen from "./screens/AccountScreen";
import EditProfile from "./screens/EditProfile";
import NotificationScreen from "./screens/NotificationScreen";
import HelpScreen from "./screens/HelpScreen";
import PrivacyScreen from "./screens/PrivacyScreen";
import LockScreen from "./screens/LockScreen";
import { useSelector, useDispatch } from "react-redux";
import { StateTypes } from "./store";
import React, { useEffect, useRef, useState } from "react";
import { controlVerify } from "./store";
import { AppState } from "react-native";
import { RootTypeParamList } from "./types/navigation";
const Stack = createNativeStackNavigator<RootTypeParamList>();
const Tab = createBottomTabNavigator();
import socket from "./services/socket";

const Home: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Contact"
      screenOptions={{ headerShown: false }}
      tabBar={({ state }) => (
        <MainFooter currentTab={state.routeNames[state.index]} />
      )}
    >
      <Tab.Screen name="Contacts" component={ContactScreen} />
      <Tab.Screen name="Chats" component={ChatsScreen} />
      <Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  );
};

const Main = () => {
  const auth = useSelector((state: StateTypes) => state.auth);
  const settings = useSelector((state: StateTypes) => state.settings);
  const [active, setActive] = useState(false);
  const dispatch = useDispatch();
  function handleConnect() {
    socket.emit("active-connect", auth);
  }
  useEffect(() => {
    if (auth.isAuth && socket?.id) {
      if (socket.connected) {
        handleConnect();
      }
      socket.on("connect", handleConnect);
    }
    const subscription = AppState.addEventListener("change", (nextState) => {
      if (nextState.match(/inactive|background/)) {
        dispatch(controlVerify({ set: false }));
      }
      setActive(true);
    });

    return () => {
      subscription.remove();
      socket.off("connect");
    };
  }, []);
  if (settings.biometrics && !settings.verified) {
    return <LockScreen />;
  }
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!auth.isAuth && (
          <Stack.Screen name="Get Started" component={GetStarted} />
        )}
        {!auth.isAuth && (
          <Stack.Screen name="Mobile Number" component={MobileNumber} />
        )}
        {!auth.isAuth && (
          <Stack.Screen name="Verify Phone" component={VerifyPhone} />
        )}
        {!auth.isAuth && (
          <Stack.Screen name="Profile Setup" component={ProfileSetup} />
        )}
        {auth.isAuth && <Stack.Screen name="Home" component={Home} />}
        {auth.isAuth && <Stack.Screen name="Chat" component={ChatScreen} />}
        {auth.isAuth && <Stack.Screen name="Add" component={AddScreen} />}
        {auth.isAuth && (
          <Stack.Screen name="Account" component={AccountScreen} />
        )}
        {auth.isAuth && <Stack.Screen name="Edit" component={EditProfile} />}
        {auth.isAuth && (
          <Stack.Screen name="Notification" component={NotificationScreen} />
        )}
        {auth.isAuth && <Stack.Screen name="Help" component={HelpScreen} />}
        {auth.isAuth && (
          <Stack.Screen name="Privacy" component={PrivacyScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Main;
