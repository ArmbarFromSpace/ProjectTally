import { StyleSheet, Text, View } from "react-native";
import { Card } from "../constants/cardDeck";

type Props = {
  card: Card;
};
export default function PlayingCard({ card }: Props) {
  return (
    <View style={styles.card}>
      <Text
        style={{
          color: card.color === "Red" ? "red" : "black",
          fontSize: 40,
          fontWeight: "bold",
        }}
      >
        {card.rank}
      </Text>
      <Text
        style={{
          color: card.color === "Red" ? "red" : "black",
          fontSize: 40,
          fontWeight: "bold",
        }}
      >
        {card.suit}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 87,
    height: 136,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#d9d9d9",
    borderRadius: 5,
  },
});
