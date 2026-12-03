import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function countTrainer() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.screen}>
      <Header pageTitle="Mental Trainer" />
      <View style={styles.countRow}>
        <View style={styles.countBox}>
          <Text style={styles.countNumber}>{count}</Text>
          <Text style={styles.countLabel}>Show Count</Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 30 }}>
        <Pressable 
            style={({pressed}) => [styles.countButton, pressed && styles.pressed]}
            onPress={() => setCount(0)}
        >
            <Text style={styles.countButtonValue}>Deal Next</Text>                      
        </Pressable>
      </View>
      <View>
        <Pressable 
            style={({pressed}) => [styles.resetButton, pressed && styles.pressed]}
            onPress={() => setCount(0)} 
        >
            <Text style={styles.resetText}>Reset Count</Text>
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
