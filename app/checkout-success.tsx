import { router } from "expo-router";
import { Button, Text, View } from "react-native";
import { Stack } from "expo-router";

export default function CheckoutSuccessScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Success", headerBackVisible: false }} />
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          gap: 16,
        }}
      >
        <Text>Payment successful!</Text>
        <Button title="Done" onPress={() => router.replace("/")} />
      </View>
    </>
  );
}
