import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";

const offers = [
  {
    id: "1",
    discount: "30% OFF",
    title: "Bridal Glow Package",
    subtitle: "Complete bridal beauty treatment",
    duration: "4 hours",
    rating: "4.9",
    colors: ["#f36aa3", "#e7549a"],
  },
  {
    id: "2",
    discount: "25% OFF",
    title: "Luxury Spa Day",
    subtitle: "Full body massage & facial",
    duration: "3 hours",
    rating: "4.8",
    colors: ["#e2b04c", "#d19a2c"],
  },
  {
    id: "3",
    discount: "20% OFF",
    title: "Hair Care Combo",
    subtitle: "Cut, spa & styling",
    duration: "2 hours",
    rating: "4.7",
    colors: ["#c96ad6", "#a855c1"],
  },
];

export default function TrendingOffers() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Trending Offers</Text>
          <Text style={styles.subheading}>Limited time deals</Text>
        </View>

        <TouchableOpacity>
          <Text style={styles.seeAll}>
            See All <Ionicons name="arrow-forward" size={14} />
          </Text>
        </TouchableOpacity>
      </View>

      {/* Cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {offers.map((offer) => (
          <LinearGradient
            key={offer.id}
            colors={offer.colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            {/* Discount */}
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{offer.discount}</Text>
            </View>

            {/* Text */}
            <Text style={styles.title}>{offer.title}</Text>
            <Text style={styles.subtitle}>{offer.subtitle}</Text>

            {/* Meta */}
            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <Ionicons name="time-outline" size={14} color="#fff" />
                <Text style={styles.metaText}>{offer.duration}</Text>
              </View>

              <View style={styles.metaItem}>
                <Ionicons name="star" size={14} color="#ffd700" />
                <Text style={styles.metaText}>{offer.rating}</Text>
              </View>

              <TouchableOpacity style={styles.bookBtn}>
                <Text style={styles.bookText}>Book Now</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 28,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  heading: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1E1E1E",
  },

  subheading: {
    fontSize: 13,
    color: "#777",
    marginTop: 2,
  },

  seeAll: {
    fontSize: 14,
    color: "#ec5fa7",
    fontWeight: "500",
  },

  scroll: {
    paddingLeft: 16,
    paddingRight: 8,
  },

  card: {
    width: 300,
    borderRadius: 26,
    padding: 18,
    marginRight: 16,

    shadowColor: "#ffffffff",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 8,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 14,
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    marginBottom: 16,
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  metaItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  metaText: {
    marginLeft: 4,
    color: "#fff",
    fontSize: 13,
    fontWeight: "500",
  },

  bookBtn: {
    backgroundColor: "rgba(255,255,255,0.8)",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  bookText: {
    color: "#1e1e1e",
    fontWeight: "600",
    fontSize: 13,
  },
});
