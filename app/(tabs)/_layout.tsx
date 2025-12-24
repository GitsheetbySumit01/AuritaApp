import { View } from "react-native";
import { Slot } from "expo-router";
import Navigation from "@/components/ui/navigation";

export default function TabsLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Slot />
      <Navigation />
    </View>
  );
}
