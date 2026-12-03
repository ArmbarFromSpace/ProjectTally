import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "../components/Footer";
import Header from "../components/Header";
 
export default function countTrainer() {
const [rightCount, setRightCount] = useState(0);
const [wrongCount, setWrongCount] = useState(0);
    
    return (
        <SafeAreaView style={styles.screen}>
            <Header pageTitle="Value Trainer"/>
            <View style={styles.countRow}>
                <View style={styles.countBox}>
                    <Text style={styles.countNumber}>{rightCount}</Text>
                    <Text style={styles.countLabel}>Right</Text>
                </View>

                <View style={styles.countBox}>
                    <Text style={styles.countNumber}>{wrongCount}</Text>
                    <Text style={styles.countLabel}>Wrong</Text>
                </View>
                
            </View>

            <View style={styles.buttonRow}>
                
                <Pressable 
                    style={({pressed}) => [styles.countButton, pressed && styles.pressed]}
                    onPress={() => setRightCount(rightCount - 1)}
                >
                    <Text style={styles.countButtonValue}>-1</Text>                      
                </Pressable>      
                    
                <Pressable 
                    style={({pressed}) => [styles.countButton, pressed && styles.pressed]}
                    onPress={() => setRightCount(rightCount + 1)}
                    >
                    <Text style={styles.countButtonValue}>0</Text>               
                </Pressable>

                <Pressable 
                    style={({pressed}) => [styles.countButton, pressed && styles.pressed]}
                    onPress={() => setRightCount(rightCount + 1)}
                    >
                    <Text style={styles.countButtonValue}>+1</Text>               
                </Pressable>
            </View>
            <View>
                <Pressable
                    style={({pressed}) => [styles.resetButton, pressed && styles.pressed]}
                    onPress={() => setRightCount(0)}
                >
                    <Text style={styles.resetText}>Reset Count</Text>                
                </Pressable>
            </View>      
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

    countRow: {
        flexDirection: "row",
        marginTop: 16,
        gap: 16,
        paddingHorizontal: 20,
    },

    countBox: {
        // width: "100%",
        flex: 1,
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.55)",
        borderRadius: 24,
        paddingVertical: 32,
        marginTop: 24,
    },

    countNumber: {
        fontSize: 36,
        color: "gold",
        fontWeight: "300",
    },
    
    countLabel: {
        fontSize: 24,
        color: "gold",
        fontWeight: "300",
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