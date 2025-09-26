import { ThemedText } from "@/components/themed-text";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useHeaderHeight } from "@react-navigation/elements";
import { Button, View } from "react-native";

export default function WithoutInputSheet() {
  const borderColor = useThemeColor({}, "tint");
  const headerHeight = useHeaderHeight();
  return (
    <View
      style={{
        padding: 16,
        minHeight: 120,
        borderWidth: 1,
        borderColor: borderColor,
        position: "relative",
        marginTop: headerHeight,
        marginBottom: -headerHeight,
      }}
    >
      <ThemedText>
        This is a sheet with transparent header. useHeaderHeight() returns{" "}
        {headerHeight}
      </ThemedText>
      <Button title="Submit" />
    </View>
  );
}
