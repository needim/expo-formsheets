import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
        <Stack.Screen
          name="sheets/with-input"
          options={{
            presentation: "formSheet",
            sheetAllowedDetents: "fitToContents",
            title: "With Input",
            contentStyle: {
              borderWidth: 1,
              borderColor: "red",
              borderStyle: "dashed",
              flex: 1,
              padding: 2,
            },
          }}
        />
        <Stack.Screen
          name="sheets/without-input"
          options={{
            presentation: "formSheet",
            sheetAllowedDetents: "fitToContents",
            title: "Without Input",
            contentStyle: {
              borderWidth: 1,
              borderColor: "red",
              borderStyle: "dashed",
              flex: 1,
              padding: 2,
            },
          }}
        />
        <Stack.Screen
          name="sheets/transparent-header"
          options={{
            presentation: "formSheet",
            sheetAllowedDetents: "fitToContents",
            title: "Transparent Header",
            headerShown: true,
            headerTransparent: true,
            contentStyle: {
              borderWidth: 1,
              borderColor: "red",
              borderStyle: "dashed",
              flex: 1,
              padding: 2,
            },
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
