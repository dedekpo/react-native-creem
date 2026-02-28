import Constants from "expo-constants";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { WebView } from "react-native-webview";

const apiUrl = Constants.expoConfig?.extra?.apiUrl ?? "http://localhost:3000";

export default function CheckoutScreen() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const successUrl = `${apiUrl}/thank-you`;
  const checkoutUrl = `${apiUrl}/checkout?productId=${productId}&successUrl=${encodeURIComponent(
    successUrl
  )}`;

  return (
    <>
      <Stack.Screen options={{ title: "Checkout", headerBackVisible: true }} />
      <WebView
        source={{ uri: checkoutUrl }}
        onNavigationStateChange={(navState) => {
          if (navState.url.startsWith(`${apiUrl}/thank-you`)) {
            router.replace("/checkout-success");
          }
        }}
      />
    </>
  );
}
