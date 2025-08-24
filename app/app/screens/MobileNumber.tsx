import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { BackButton, PrimaryButton } from "../components/ui/Buttons";
import CountryCodeDropdownPicker from "react-native-dropdown-country-picker";
import React, { useState } from "react";
import colors from "../constants/colors";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { StateTypes } from "../store";
import { update, updateCode, updateCountry } from "../store";
import RestApi, { ErrorStateType } from "../services/rest-api";
const restApi = new RestApi();

const MobileNumber: React.FC = () => {
  const navigator = useNavigation();
  const phone = useSelector((state: StateTypes) => state.phone);
  const dispatch = useDispatch();
  const [isPending, setIsPending] = useState<boolean>(false);
  const [error, setError] = useState<ErrorStateType>({
    isTrue: false,
    value: "",
  });
  async function handleSave() {
    setIsPending(true);
    setError({ isTrue: false, value: "" });
    try {
      const response = await restApi.post("/auth/verify", {
        phone: phone.code + phone.no,
      });
      if (response) {
        setIsPending(false);
        navigator.navigate("Verify Phone" as never);
      }
    } catch (error) {
      setIsPending(false);
      const err = error as Error;
      setError((prev) => {
        return { isTrue: true, value: err.message };
      });
    }
  }
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.mainContainer}>
        <BackButton />
        <View style={styles.titleContainer}>
          <Text style={styles.mainText}>Enter Your Phone Number</Text>
          <Text style={styles.followText}>
            Please confirm your country code and enter your phone number
          </Text>
        </View>
        <View>
          <View style={styles.inputContainer}>
            <CountryCodeDropdownPicker
              selected={phone.code}
              setSelected={(code) => dispatch(updateCode({ code: code }))}
              setPhone={(text) => dispatch(update({ value: text }))}
              phone={phone.no}
              setCountryDetails={(country) =>
                dispatch(updateCountry({ country }))
              }
              countryCodeTextStyles={{ fontSize: 13 }}
              phoneStyles={styles.phoneStyle}
              countryCodeContainerStyles={styles.phoneStyle}
            />
          </View>
          {error.isTrue ? (
            <Text style={styles.error}>{error.value}</Text>
          ) : null}
        </View>
        <View>
          <PrimaryButton onPress={handleSave}>
            {isPending ? (
              <ActivityIndicator size={"small"} color={colors.lightGray} />
            ) : (
              "Continue"
            )}
          </PrimaryButton>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default MobileNumber;
const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    display: "flex",
    gap: Platform.select({ ios: 88, android: 50 }),
    paddingHorizontal: 20,
    paddingTop: Platform.select({ ios: 10, android: 45 }),
  },
  titleContainer: {
    gap: 10,
  },
  mainText: {
    fontSize: 25,
    fontWeight: "400",
    textAlign: "center",
  },
  followText: {
    fontSize: 16,
    fontWeight: "200",
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
  },
  phoneStyle: {
    height: "100%",
    backgroundColor: colors.lighterGray,
  },
  error: {
    color: colors.errorColor,
    fontSize: 12,
    fontWeight: "400",
  },
});
