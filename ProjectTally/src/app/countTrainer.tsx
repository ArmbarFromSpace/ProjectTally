import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
 
export default function countTrainer() {
let rightCount = 0; 
let wrongCount = 0; 

    return (
        <SafeAreaView style={styles.screen}>
            <Header pageTitle="Value Trainer"/>
            <View style={styles.countRow}>
                <View style={styles.content}>
                    <Text>{rightCount}</Text>
                    <Text>Right</Text>
                </View>

                <View style={styles.content}>
                    <Text>{wrongCount}</Text>
                    <Text>Wrong</Text>
                </View>
                
            </View>

            <View style={styles.buttonRow}>
                
                <Pressable 
                    style={({pressed}) => [styles.countButton, pressed && styles.pressed]}
                    onPress={() => rightCount--}
                >
                    <Text>-1</Text>                      
                </Pressable>      
                    
                <Pressable 
                    style={({pressed}) => [styles.countButton, pressed && styles.pressed]}
                    onPress={() => rightCount++}
                    >
                    <Text>0</Text>               
                </Pressable>

                <Pressable 
                    style={({pressed}) => [styles.countButton, pressed && styles.pressed]}
                    onPress={() => rightCount++}
                    >
                    <Text>+1</Text>               
                </Pressable>
            </View>
            <View>
                <Pressable
                    style={({pressed}) => [styles.resetButton, pressed && styles.pressed]}
                    onPress={() => rightCount = 0}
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
        justifyContent: "center",
        marginTop: 20,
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