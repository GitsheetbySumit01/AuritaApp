import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";

const categories = [
  { title: "Hair Care", icon: "cut-outline", bg: "#FDE2E7", value: "Hair" },
  { title: "Skin Care", icon: "sparkles-outline", bg: "#F5E6C8", value: "Skin" },
  { title: "Makeup", icon: "color-palette-outline", bg: "#FDE2E7", value: "Makeup" },
  { title: "Spa", icon: "water-outline", bg: "#F5E6C8", value: "Spa" },
  { title: "Bridal", icon: "heart-outline", bg: "#FDE2E7", value: "Bridal" },
  { title: "Nail Art", icon: "flower-outline", bg: "#F5E6C8", value: "Nails" },
];

export default function Categories() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Categories</Text>
        <TouchableOpacity onPress={() => router.replace("/services")}>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      {/* Grid */}
      <View style={styles.grid}>
        {categories.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, { backgroundColor: item.bg }]}
            activeOpacity={0.8}
             onPress={() =>
    router.push({
      pathname: "/services",
      params: { category: item.value },
    })
  }
          >
            <View style={styles.iconCircle}>
              <Ionicons
                name={item.icon as any}
                size={22}
                color="#D16C8F"
              />
            </View>
            <Text style={styles.cardText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 24,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1E1E1E",
  },

  seeAll: {
    fontSize: 14,
    color: "#D16C8F",
    fontWeight: "500",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "30%",
    aspectRatio: 1,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,

    // soft elevation
    shadowColor: "#ffffffff",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  iconCircle: {
    height: 44,
    width: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.7)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  cardText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333",
    textAlign: "center",
  },
});
