import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Music App with",
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="music-details"
        options={{
          title: "Music App with",
          headerShown: false,
        }}
      />
    </Stack>
  );
}
