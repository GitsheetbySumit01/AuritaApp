import React, { useState } from "react";
import { View, Text, TouchableOpacity, LayoutAnimation } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Colors } from "@/constants/colors";

export default function FAQItem({ question, answer }: any) {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen(!open);
  };

  return (
    <TouchableOpacity
      onPress={toggle}
      style={{
        backgroundColor: Colors.white,
        padding: 18,
        borderRadius: 16,
        marginBottom: 12,
      }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text style={{ fontSize: 15, fontWeight: "600", color: Colors.textDark }}>
          {question}
        </Text>
        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={20}
          color={Colors.primary}
        />
      </View>

      {open && (
        <Text
          style={{
            marginTop: 10,
            color: Colors.textLight,
            lineHeight: 22,
          }}
        >
          {answer}
        </Text>
      )}
    </TouchableOpacity>
  );
}
