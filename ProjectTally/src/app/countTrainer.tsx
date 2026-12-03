import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PlayingCard from "../components/PlayingCard";
import { cardDeck } from "../constants/cardDeck";

export default function countTrainer() {
  let count = 0;
  const getRandomCard = () => {
    return cardDeck[Math.floor(Math.random() * cardDeck.length)];
  };
  const [card, setCard] = useState(getRandomCard());
  const [rightCount, setRightCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);

  const pullNewCard = () => {
    let newCard = getRandomCard();
    while (newCard === card) {
      newCard = getRandomCard();
    }
    setCard(newCard);
  };
  const answerCard = (guess: number) => {
    pullNewCard();
  };
  const resetTrainer = () => {
    setRightCount(0);
    setWrongCount(0);
    pullNewCard();
  };

  return (
    <SafeAreaView>
      <Header pageTitle="Value Trainer" />
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 30 }}>
        <View>
          <Text>Right</Text>
          <Text>{rightCount}</Text>
        </View>
        <View>
          <Text>Wrong</Text>
          <Text>{wrongCount}</Text>
        </View>
      </View>
      <View style={{ alignItems: "center" }}>
        <PlayingCard card={card} />
      </View>
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 30 }}>
        <Pressable onPress={() => answerCard(-1)}>
          <View>
            <Text>-1</Text>
          </View>
        </Pressable>
        <Pressable onPress={() => answerCard(0)}>
          <View>
            <Text>0</Text>
          </View>
        </Pressable>
        <Pressable onPress={() => answerCard(1)}>
          <View>
            <Text>+1</Text>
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

const styles = StyleSheet.create({});
