import TextBox from "@/components/TextBox";
import { useForm } from "react-hook-form";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// import { useRouter } from "expo-router";
// import { CheckBox } from "expo-checkbox";
// import {zodResolver} from "@hookform/resolvers/zod";
// import DateTimePicker, { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import Footer from "../components/Footer";
import Header from "../components/Header";
import {
  AuthenticationForm,
  AuthenticationFormInput,
} from "../schema/authentacationSchema";

export default function SignUp() {
  const {
    control,
    formState: { errors },
  } = useForm<AuthenticationFormInput, AuthenticationForm>({
    defaultValues: {
      userName: "",
      passWord: "",
    },
    mode: "onBlur",
  });
  return (
    <SafeAreaView>
      <Header pageTitle="Tally" />
      <View>
        <TextBox BoxText="Username" accessibilityLabel="Username" />
      </View>
      <Footer />
    </SafeAreaView>
  );
}
