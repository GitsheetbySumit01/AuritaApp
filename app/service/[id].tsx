import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

import { servicesData } from "@/data/servicesData";
import { useCart } from "@/context/CardContext";

export default function ServiceDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const service = servicesData[id];

  const { addToCart } = useCart(); // ✅ CORRECT FUNCTION

  const [selectedAddons, setSelectedAddons] = useState<
    { name: string; price: number }[]
  >([]);

  if (!service) {
    return (
      <View style={styles.center}>
        <Text>Service not found</Text>
      </View>
    );
  }

  /* ---------- ADDON TOGGLE ---------- */
  const toggleAddon = (addon: { name: string; price: number }) => {
    setSelectedAddons((prev) =>
      prev.find((a) => a.name === addon.name)
        ? prev.filter((a) => a.name !== addon.name)
        : [...prev, addon]
    );
  };

  const addonsTotal = selectedAddons.reduce(
    (sum, a) => sum + a.price,
    0
  );

  /* ---------- BOOK NOW ---------- */
  const handleBookNow = () => {
    addToCart({
      id,
      title: service.title,
      price: service.price, // base price only
      image: service.image,
      addons: selectedAddons,
      booking: {
        step: 1,
        completed: false,
      },
    });

    router.push(`/booking/date-time?id=${id}`);
  };

  return (
    <ScrollView style={styles.bg}>
      {/* IMAGE */}
      <Image source={service.image} style={styles.image} />

      <View style={styles.card}>
        {/* CATEGORY */}
        <Text style={styles.category}>
          {service.category.toUpperCase()}
        </Text>

        {/* TITLE */}
        <Text style={styles.title}>{service.title}</Text>

        {/* META */}
        <View style={styles.meta}>
          <Ionicons name="star" size={14} color="#f4b400" />
          <Text>{service.rating}</Text>
          <Text> · {service.duration}</Text>
        </View>

        {/* DESCRIPTION */}
        <Text style={styles.desc}>{service.description}</Text>

        {/* INCLUDED */}
        <Text style={styles.section}>What’s Included</Text>
        {service.includes.map((item: string) => (
          <Text key={item} style={styles.include}>
            ✓ {item}
          </Text>
        ))}

        {/* ADDONS */}
        <Text style={styles.section}>Add-ons</Text>
        {service.addons.map(
          (addon: { name: string; price: number }) => {
            const active = selectedAddons.find(
              (a) => a.name === addon.name
            );

            return (
              <TouchableOpacity
                key={addon.name}
                onPress={() => toggleAddon(addon)}
                style={[
                  styles.addon,
                  active && styles.addonActive,
                ]}
              >
                <Text
                  style={[
                    styles.addonText,
                    active && styles.addonTextActive,
                  ]}
                >
                  {addon.name}
                </Text>
                <Text
                  style={[
                    styles.addonText,
                    active && styles.addonTextActive,
                  ]}
                >
                  + ₹{addon.price}
                </Text>
              </TouchableOpacity>
            );
          }
        )}

        {/* BOOK BUTTON */}
        <TouchableOpacity
          style={styles.book}
          onPress={handleBookNow}
        >
          <Text style={styles.bookText}>
            Book Now · ₹{service.price + addonsTotal}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  bg: {
    backgroundColor: "#FFF7F9",
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: 280,
  },
  card: {
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "#fff",
    padding: 20,
  },
  category: {
    color: "#EC5FA7",
    fontWeight: "600",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 4,
  },
  meta: {
    flexDirection: "row",
    gap: 6,
    marginVertical: 6,
    alignItems: "center",
  },
  desc: {
    color: "#666",
    marginVertical: 12,
    lineHeight: 20,
  },
  section: {
    fontWeight: "700",
    marginTop: 14,
    marginBottom: 6,
  },
  include: {
    marginVertical: 3,
    color: "#444",
  },
  addon: {
    backgroundColor: "#FDE7F1",
    padding: 14,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  addonActive: {
    backgroundColor: "#EC5FA7",
  },
  addonText: {
    fontWeight: "500",
  },
  addonTextActive: {
    color: "#fff",
  },
  book: {
    backgroundColor: "#EC5FA7",
    padding: 16,
    borderRadius: 26,
    alignItems: "center",
    marginTop: 24,
  },
  bookText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
