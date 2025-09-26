import { useThemeColor } from "@/hooks/use-theme-color";
import { useId } from "react";
import { Button, TextInput, View } from "react-native";

export default function WithInputSheet() {
  const borderColor = useThemeColor({}, "tint");
  const id = useId();
  return (
    <View style={{ gap: 16, padding: 12 }} key={id}>
      <TextInput
        autoFocus
        style={{
          borderWidth: 1,
          borderColor: borderColor,
          padding: 8,
          borderRadius: 4,
        }}
      />
      <Button title="Submit" />
    </View>
  );
}
