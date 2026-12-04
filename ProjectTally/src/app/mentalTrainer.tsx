import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PlayingCard from "../components/PlayingCard";
import { Card, cardDeck } from "../constants/cardDeck";

export default function countTrainer() {
  let count = 0;
  const shuffleDeck = () => {
    const shuffledDeck = [...cardDeck];
    for (let i = shuffledDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = shuffledDeck[i];
      shuffledDeck[i] = shuffledDeck[j];
      shuffledDeck[j] = temp;
    }
    return shuffledDeck;
  };
  const [deck, setDeck] = useState(shuffleDeck());
  const [cardNumber, setCardNumber] = useState(0);
  const [card, setCard] = useState<Card | null>(null);
  const [runningCount, setRunningCount] = useState(0);
  const [showCount, setShowCount] = useState(false);

  const dealNextCard = () => {
    if (cardNumber === deck.length) return;
    const nextCard = deck[cardNumber];
    setCard(nextCard);
    setCardNumber(cardNumber + 1);
  };
  const resetTrainer = () => {
    setDeck(shuffleDeck());
    setCardNumber(0);
    setCard(null);
    setRunningCount(0);
    setShowCount(false);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Header pageTitle="Mental Trainer" />
      <View>
        <Pressable onPress={() => setShowCount(!showCount)}>
          <View>
            <Text>{showCount ? `Count: ${runningCount}` : "Show Count"}</Text>
          </View>
        </Pressable>
      </View>
      <View style={{ alignItems: "center" }}>
        {card && <PlayingCard card={card} />}
      </View>
      <View>
        <Pressable onPress={dealNextCard}>
          <View>
            <Text>Deal Next</Text>
          </View>
        </Pressable>
      </View>
      <View>
        <Pressable onPress={resetTrainer}>
          <View>
            <Text>Reset Trainer</Text>
          </View>
        </Pressable>
      </View>
      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
