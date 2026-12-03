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
      <View style={styles.countRow}>
        <Pressable 
            style={({pressed}) => [styles.countBox, pressed && styles.pressed]}
            onPress={() => setShowCount(!showCount)}
        >
          <View>
            <Text>{showCount ? `Count: ${runningCount}` : "Show Count"}</Text>
          </View>
        </Pressable>
      </View>
      <View style={{ alignItems: "center" }}>
        {card && <PlayingCard card={card} />}
      </View>
      <View style={{flexDirection: "row", justifyContent: "center", gap: 30}}>
        <Pressable 
            style={({pressed}) => [styles.countButton, pressed && styles.pressed]}
            onPress={dealNextCard}
        >
          <View>
            <Text style={styles.countButtonValue}>Deal Next</Text>
          </View>
        </Pressable>
      </View>
      <View>
        <Pressable 
            onPress={resetTrainer}
            style={({pressed}) => [styles.resetButton, pressed && styles.pressed]}
        >
          <View>
            <Text style={styles.resetText}>Reset Trainer</Text>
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
        backgroundColor: "darkgreen",
    },

    countRow: {
        flexDirection: "row",
        marginTop: 16,
        gap: 16,
        paddingHorizontal: 20,
        marginBottom: 16,
    },

    countBox: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.55)",
        borderRadius: 24,
        paddingVertical: 32,
        marginTop: 24,
    },

    countNumber: {
        fontSize: 48,
        color: "gold",
        fontWeight: "400",
    },
    
    countLabel: {
        fontSize: 36,
        color: "gold",
        fontWeight: "500",
    },

    countButton: {
        flex: 1,
        backgroundColor: "lightgrey",
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 28,
        alignItems: "center",
        alignSelf: "center",
        marginHorizontal: 20,
    },

    countButtonValue: {
        fontSize: 30,
        fontWeight: "300",
    },

    resetButton: {
        backgroundColor: "darkred",
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 28,
        marginVertical: 24  ,
        width: 200,
        alignItems: "center",
        alignSelf: "center",
    },
    
    resetText: {
        color: "white",
        fontSize: 18,
    },

    pressed: {
        opacity: 0.75,
    },
});
