import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useCart } from "@/context/CardContext";

/* ---------- MOCK STYLIST DATA ---------- */
const stylists = [
  {
    id: "stylist-1",
    name: "Priya S.",
    role: "Senior Stylist",
    rating: 4.9,
    available: true,
    image: require("@/assets/images/image1.jpg"),
  },
  {
    id: "stylist-2",
    name: "Anjali V.",
    role: "Skin Specialist",
    rating: 4.8,
    available: true,
    image: require("@/assets/images/image2.avif"),
  },
  {
    id: "stylist-3",
    name: "Meera K.",
    role: "Hair Expert",
    rating: 4.7,
    available: false,
    image: require("@/assets/images/image3.jpg"),
  },
  {
    id: "stylist-4",
    name: "Sneha G.",
    role: "Makeup Artist",
    rating: 4.9,
    available: true,
    image: require("@/assets/images/image1.jpg"),
  },
];

export default function StylistScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { updateCartItem } = useCart();

  const [selectedStylist, setSelectedStylist] =
    useState<any>(null);

  const handleContinue = () => {
    if (!selectedStylist) return;

    updateCartItem(id, {
      booking: {
        stylist: selectedStylist,
        step: 3,
      },
    });

    router.push(`/booking/summary?id=${id}`);
  };

  return (
    <View style={styles.bg}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choose Your Stylist</Text>
      </View>

      {/* PROGRESS */}
      <View style={styles.progress}>
        <View style={styles.doneDot} />
        <View style={styles.line} />
        <View style={styles.activeDot} />
        <View style={styles.line} />
        <View style={styles.dot} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.grid}>
          {stylists.map((s) => {
            const active = selectedStylist?.id === s.id;

            return (
              <TouchableOpacity
                key={s.id}
                disabled={!s.available}
                onPress={() => setSelectedStylist(s)}
                style={[
                  styles.card,
                  active && styles.cardActive,
                  !s.available && styles.cardDisabled,
                ]}
              >
                <Image source={s.image} style={styles.avatar} />

                <Text style={styles.name}>{s.name}</Text>
                <Text style={styles.role}>{s.role}</Text>

                {s.available ? (
                  <View style={styles.ratingRow}>
                    <Ionicons
                      name="star"
                      size={14}
                      color="#f4b400"
                    />
                    <Text style={styles.rating}>
                      {s.rating}
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.unavailable}>
                    Unavailable
                  </Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* CONTINUE */}
      <TouchableOpacity
        style={[
          styles.cta,
          !selectedStylist && { opacity: 0.5 },
        ]}
        disabled={!selectedStylist}
        onPress={handleContinue}
      >
        <Text style={styles.ctaText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: "#FFF7F9",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  progress: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  dot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#E5E5E5",
  },
  activeDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#EC5FA7",
  },
  doneDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#EC5FA7",
  },
  line: {
    width: 50,
    height: 2,
    backgroundColor: "#EC5FA7",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  cardActive: {
    borderWidth: 2,
    borderColor: "#EC5FA7",
  },
  cardDisabled: {
    opacity: 0.4,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  name: {
    fontWeight: "700",
    fontSize: 14,
  },
  role: {
    fontSize: 12,
    color: "#777",
    marginVertical: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rating: {
    fontWeight: "600",
  },
  unavailable: {
    color: "#999",
    fontSize: 12,
    marginTop: 6,
  },

  cta: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: "#EC5FA7",
    padding: 16,
    borderRadius: 28,
    alignItems: "center",
  },
  ctaText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
