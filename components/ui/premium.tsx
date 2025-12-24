import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";

export default function Premium() {
  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={["#f36aa3", "#e7549a"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Header */}
        <View style={styles.header}>
          <Ionicons
            name="sparkles-outline"
            size={18}
            color="#efdb47ff"
          />
          <Text style={styles.premiumText}>
            Premium Experience
          </Text>
        </View>

        {/* Main Text */}
        <Text style={styles.title}>Ready to Glow?</Text>
        <Text style={styles.subtitle}>
          Book your beauty appointment in just 2 minutes
        </Text>

        {/* Button */}
        <TouchableOpacity activeOpacity={0.85} style={styles.button}>
          <Ionicons
            name="calendar-outline"
            size={22}
            color="#1e1e1e"
          />
          <Text style={styles.buttonText}>Book Now</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}
const styles = StyleSheet.create({
  wrapper: {
    marginTop: 24,
    paddingHorizontal: 16,
  },

  card: {
    borderRadius: 28,
    padding: 20,
    overflow: "hidden",

    shadowColor: "#ffffffff",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 10,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  premiumText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.9)",
    marginBottom: 20,
    lineHeight: 22,
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "rgba(255,255,255,0.65)",
    paddingVertical: 14,
    borderRadius: 30,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },

  buttonText: {
    marginLeft: 10,
    fontSize: 18,
    fontWeight: "600",
    color: "#1e1e1e",
  },
});
