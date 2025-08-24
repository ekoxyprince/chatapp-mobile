import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import colors from "../../constants/colors";
import { useState } from "react";

interface ImageCardProps {
  url: string;
  postedStatus: boolean;
  isOnline: boolean;
}

const ImageCard: React.FC<ImageCardProps> = ({
  url,
  postedStatus,
  isOnline,
}: ImageCardProps) => {
  const [loaded, SetLoaded] = useState<boolean>(false);
  function handleShow() {
    SetLoaded((prev) => {
      return !prev;
    });
  }

  return (
    <TouchableOpacity
      style={[
        styles.statusContainer,
        !postedStatus ? { backgroundColor: colors.lightBg } : null,
      ]}
    >
      <View style={styles.imageContainer}>
        {!loaded && (
          <ActivityIndicator style={styles.activity} size={"large"} />
        )}
        <Image
          onLoadEnd={handleShow}
          style={styles.image}
          source={{
            uri: url,
          }}
        />
        {isOnline && (
          <View style={styles.onlineStatusContainer}>
            <View style={styles.status}></View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default ImageCard;
const styles = StyleSheet.create({
  statusContainer: {
    width: 75,
    height: 75,
    borderRadius: 18,
    backgroundColor: colors.statusColor,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    width: 70,
    height: 70,
    borderRadius: 16,
    backgroundColor: colors.lightBg,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  image: {
    width: 65,
    height: 65,
    borderRadius: 14,
  },
  onlineStatusContainer: {
    position: "absolute",
    top: -3,
    right: -3,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.lightBg,
    alignItems: "center",
    justifyContent: "center",
  },
  status: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.activeColor,
  },
  activity: {
    position: "absolute",
    top: "25%",
    left: "25%",
  },
});
