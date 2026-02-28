import { router } from "expo-router";
import { Button, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Button
        title="Pay Now"
        onPress={() =>
          router.push({
            pathname: "/checkout",
            params: { productId: "prod_3AcORqX0g1hRZfmIPjWYXu" },
          })
        }
      />
      <Button
        title="Subscribe"
        onPress={() =>
          router.push({
            pathname: "/checkout",
            params: { productId: "prod_5FqHCltQNQu0deJNWLVVTa" },
          })
        }
      />
    </View>
  );
}
