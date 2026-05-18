import { Stack } from "expo-router";
import { ROUTES, ROUTES_PATH } from "../../constants";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name={ROUTES.index}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={ROUTES_PATH.musicDetails}
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
