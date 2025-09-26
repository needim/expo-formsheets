import { ThemedText } from "@/components/themed-text";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Button, View } from "react-native";

export default function WithoutInputSheet() {
  const borderColor = useThemeColor({}, "tint");
  return (
    <View
      style={{
        padding: 16,
        minHeight: 120,
        borderWidth: 1,
        borderColor: borderColor,
        position: "relative",
      }}
    >
      <ThemedText>This is a sheet without input</ThemedText>
      <Button title="Submit" />
    </View>
  );
}
