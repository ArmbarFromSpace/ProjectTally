import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
 
export default function cardCounter() {
  const [count, setCount] = useState(0);

    return (
        <SafeAreaView style={styles.screen}>
            <Header pageTitle="Card Counter"/>
            <View style={styles.content}>
                <View style={styles.countBox}>
                    <Text style={styles.countNumber}>{count}</Text>
                    <Text style={styles.countLabel}>Current Count</Text>
                </View>
            </View>
            <View style={styles.buttonRow}>
                
                    <Pressable 
                        style={({pressed}) => [styles.countButton, pressed && styles.pressed]}
                        onPress={() => setCount(count - 1)}
                    >
                        <Text style={styles.countButtonValue}>-1</Text>
                        <Text style={styles.countButtonText}>For Cards</Text>
                        <Text style={styles.countButtonText}>10, J, Q, K, A</Text>
                    </Pressable>
                
                    <Pressable 
                        style={({pressed}) => [styles.countButton, pressed && styles.pressed]}
                        onPress={() => setCount(count + 1)}>
                        <Text style={styles.countButtonValue}>+1</Text>
                        <Text style={styles.countButtonText}>For Cards</Text>                        
                        <Text style={styles.countButtonText}>2, 3, 4, 5, 6</Text>                
                    </Pressable>
            </View>
                <Pressable 
                    style={({pressed}) => [styles.resetButton, pressed && styles.pressed]}
                    onPress={() => setCount(0)} 
                >
                    <Text style={styles.resetText}>Reset Count</Text>
                </Pressable>
            <Footer/>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "darkgreen",
    },

    content: {
        alignItems: "center",
        paddingHorizontal: 40,
    },

    countBox: {
        width: "100%",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.55)",
        borderRadius: 24,
        paddingVertical: 32,
        marginTop: 24,
    },

    countNumber: {
        fontSize: 72,
        color: "gold",
        fontWeight: "400",
    },
    
    countLabel: {
        fontSize: 24,
        color: "gold",
        fontWeight: "500",
    },

    buttonRow: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 40,
    },

    countButton: {
        flex: 1,
        backgroundColor: "lightgrey",
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 8,
        alignItems: "center",
        marginHorizontal: 20,
    },

    countButtonValue: {
        fontSize: 30,
        fontWeight: "300",
    },
    
    countButtonText: {
        fontSize: 20,
        fontWeight: "300",
    },
    
    countButtonCards: {
        fontSize: 36,
        marginTop: 4,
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