import Header from "@/components/Header";
import { Pressable, StyleSheet, Text, View } from "react-native";
export default function SignIn() {
  return (
    <View>
      <Header pageTitle="Sign-In" />
      <View style={styles.container}>
        <Pressable>
          <Text>Log In</Text>
        </Pressable>
      </View>
      <View style={styles.container}>
        <Pressable>
          <Text>Sign Up</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
});
