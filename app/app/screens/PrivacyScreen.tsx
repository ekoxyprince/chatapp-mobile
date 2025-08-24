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
import { useSelector, useDispatch } from "react-redux";
import { StateTypes } from "../store";
import { updateBiometrics } from "../store";
import RestApi from "../services/rest-api";
const request = new RestApi();
const PrivacyScreen: React.FC = () => {
  const settings = useSelector((state: StateTypes) => state.settings);
  const dispatch = useDispatch();
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <BackButton />
          <Text style={styles.headerText}>Privacy & Security</Text>
        </View>
        <View style={styles.body}>
          <View style={styles.wrapper}>
            <Text style={styles.text}>Enable FaceID/Biometrics</Text>
            <Switch
              trackColor={{ false: "#767577", true: colors.primaryTransparent }}
              thumbColor={settings.biometrics ? colors.primaryColor : "#f4f3f4"}
              value={settings.biometrics}
              onValueChange={() => {
                dispatch(updateBiometrics({}));
              }}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default PrivacyScreen;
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
