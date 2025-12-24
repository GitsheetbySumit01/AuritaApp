import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

const services = [
  {
    id: 1,
    category: "SKIN CARE",
    title: "Luxury Facial",
    price: "₹1499",
    duration: "60 min",
    rating: 4.9,
    image: require("../../assets/images/image1.jpg"),
  },
  {
    id: 2,
    category: "MAKEUP",
    title: "Bridal Makeup",
    price: "₹8999",
    duration: "120 min",
    rating: 4.8,
    image: require("../../assets/images/image2.avif"),
  },
  {
    id: 3,
    category: "SPA",
    title: "Aroma Therapy",
    price: "₹2499",
    duration: "90 min",
    rating: 4.7,
    image: require("../../assets/images/image1.jpg"),
  },
  {
    id: 4,
    category: "HAIR CARE",
    title: "Hair Spa",
    price: "₹1999",
    duration: "75 min",
    rating: 4.6,
    image: require("../../assets/images/image2.avif"),
  },
  {
    id: 5,
    category: "NAIL ART",
    title: "Premium Nail Art",
    price: "₹1299",
    duration: "45 min",
    rating: 4.5,
    image: require("../../assets/images/image1.jpg"),
  },
];

export default function Services() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>Trending Services</Text>
        <Text style={styles.viewAll}>View All</Text>
      </View>

      {/* Horizontal List */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {services.map((item) => (
          <View key={item.id} style={styles.card}>
            {/* Image */}
            <Image source={item.image} style={styles.image} />

            {/* Rating */}
            <View style={styles.rating}>
              <Ionicons name="star" size={14} color="#f4b400" />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>

            {/* Content */}
            <View style={styles.content}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.title}>{item.title}</Text>

              <View style={styles.meta}>
                <Text style={styles.price}>{item.price}</Text>
                <View style={styles.time}>
                  <Ionicons name="time-outline" size={14} color="#777" />
                  <Text style={styles.duration}>{item.duration}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    marginTop: 24,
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
    fontWeight: "600",
    color: "#1E1E1E",
  },

  viewAll: {
    fontSize: 14,
    color: "#ec5fa7",
    fontWeight: "500",
  },

  scroll: {
    paddingLeft: 16,
    paddingRight: 8,
  },

  card: {
    width: 220,
    borderRadius: 20,
    backgroundColor: "#fff",
    marginRight: 16,
    overflow: "hidden",

    shadowColor: "#ffffffff",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },

  image: {
    width: "100%",
    height: 130,
    resizeMode: "cover",
  },

  rating: {
    position: "absolute",
    top: 10,
    left: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },

  ratingText: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: "600",
  },

  content: {
    padding: 12,
  },

  category: {
    fontSize: 11,
    color: "#ec5fa7",
    fontWeight: "600",
    marginBottom: 4,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },

  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ec5fa7",
  },

  time: {
    flexDirection: "row",
    alignItems: "center",
  },

  duration: {
    marginLeft: 4,
    fontSize: 13,
    color: "#777",
  },
});
