import { Image, StyleSheet, Text, View } from "react-native";

type Props = {
  // Props for the Header component
  pageTitle: string;
};
// Header component definition which accepts a title prop and displays our logo
export default function Header({ pageTitle }: Props) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 10,
      }}
    >
      <View>
        <Image source={require("@/assets/HeaderImages/Cards.png")} />
      </View>
      <View>
        <Text style={styles.headertext}>{pageTitle}</Text>
      </View>
      <View>
        <Image source={require("@/assets/HeaderImages/Chips.png")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headertext: {
    fontFamily: "BigShoulders",
    fontSize: 50,
    fontWeight: "bold",
    color: "#E4D71B",
  },
});
