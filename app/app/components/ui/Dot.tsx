import { View, StyleSheet } from "react-native";
import colors from "../../constants/colors";

const Dot = () => {
  return <View style={styles.dot}></View>;
};

export default Dot;
const styles = StyleSheet.create({
  dot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lighterGray,
  },
});
