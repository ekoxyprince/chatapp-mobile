import {
  View,
  SafeAreaView,
  StyleSheet,
  Text,
  Platform,
  TextInput,
  Image,
  ActivityIndicator,
} from "react-native";
import { BackButton, PrimaryButton } from "../components/ui/Buttons";
import colors from "../constants/colors";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import RestApi from "../services/rest-api";
import { useToast } from "react-native-toast-notifications";
import { useSelector } from "react-redux";
import useFetch from "../hooks/useFetch";
import { StateTypes } from "../store";

interface ImageType {
  uri: string;
  name: string;
  type: string;
}

const EditProfile: React.FC = () => {
  const token = useSelector((state: StateTypes) => state.auth.token);
  const { data, refetch } = useFetch("/user/details", "user-details", token);
  const [image, setImage] = useState<ImageType | null>({
    uri: data?.image,
    name: "",
    type: "",
  });
  const [isLoading, setIsLoading] = useState<Boolean>(false);
  const [firstname, setFirstname] = useState<string>(data?.firstname);
  const [lastname, setLastname] = useState<string>(data?.lastname);
  const toast = useToast();
  async function pickImage() {
    setIsLoading(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        aspect: [16, 9],
        quality: 1,
      });
      if (!result.canceled) {
        const restApi = new RestApi(
          "https://api.cloudinary.com/v1_1/dfsssnsvf"
        );
        const form = new FormData();
        const selectedImage = {
          uri: result.assets[0].uri,
          type: result.assets[0].mimeType!,
          name: result.assets[0].fileName!,
        };
        form.append("file", selectedImage as any);
        form.append("upload_preset", "dev@ekoxy");
        const res = await restApi.post("/image/upload", form, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        setImage({ uri: res.secure_url, name: "", type: "" });
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      toast.show("Something went wrong", { type: "danger" });
    }
  }
  async function handleSave() {
    const reaction = toast.show("updating...");
    const restApi = new RestApi();
    try {
      const response = await restApi.patch(
        "/user/details",
        {
          image: image?.uri,
          firstname,
          lastname,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      refetch();
      toast.update(reaction, response.message, { type: "success" });
    } catch (error) {
      const err = error as Error;
      toast.update(reaction, err.message, { type: "danger" });
    }
  }
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <BackButton />
          <Text style={styles.headerText}>Edit Profile</Text>
        </View>
        <View style={styles.profileContent}>
          <View style={styles.iconContainer}>
            {isLoading ? (
              <ActivityIndicator color={colors.shadowColor} size={"large"} />
            ) : data ? (
              <Image
                style={styles.selectedImage}
                source={{ uri: image?.uri }}
              />
            ) : (
              <ActivityIndicator color={colors.shadowColor} size={"large"} />
            )}
            <Ionicons
              style={styles.addIcon}
              name="add-circle"
              size={28}
              color="black"
              onPress={pickImage}
            />
          </View>
          <View style={styles.inputContainter}>
            <TextInput
              style={styles.input}
              placeholder="First Name (Required)"
              onChangeText={(text) => setFirstname(text)}
              value={firstname}
            />
            <TextInput
              style={styles.input}
              placeholder="Last Name (Required)"
              onChangeText={(text) => setLastname(text)}
              value={lastname}
            />
          </View>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={handleSave}>Update</PrimaryButton>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default EditProfile;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    display: "flex",
    gap: Platform.select({ ios: 68, android: 50 }),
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
  profileContent: {
    gap: 35,
    alignItems: "center",
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.lighterGray,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  mainIcon: {
    fontSize: 60,
    fontWeight: "900",
  },
  selectedImage: {
    width: "100%",
    height: "100%",
    borderRadius: 60,
  },
  addIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
  },
  inputContainter: {
    width: "100%",
    gap: 20,
  },
  input: {
    height: 45,
    backgroundColor: colors.lighterGray,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonContainer: {
    width: "100%",
  },
});
