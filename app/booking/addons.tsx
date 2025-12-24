import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

import { servicesData } from "@/data/servicesData";
import { useCart } from "@/context/CardContext";

export default function AddonsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const service = servicesData[id];

  const { updateCartItem } = useCart(); // ✅ CORRECT FUNCTION

  const [selected, setSelected] = useState<
    { name: string; price: number }[]
  >([]);

  if (!service) {
    return (
      <View style={styles.center}>
        <Text>Service not found</Text>
      </View>
    );
  }

  /* ---------- TOGGLE ADDON ---------- */
  const toggleAddon = (addon: { name: string; price: number }) => {
    setSelected((prev) =>
      prev.find((a) => a.name === addon.name)
        ? prev.filter((a) => a.name !== addon.name)
        : [...prev, addon]
    );
  };

  /* ---------- CONTINUE ---------- */
  const next = () => {
    updateCartItem(id, {
      addons: selected,
      booking: {
        step: 2,
      },
    });

    router.push(`/booking/date-time?id=${id}`);
  };

  return (
    <View style={styles.bg}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add-ons</Text>
      </View>

      <ScrollView>
        <Text style={styles.subtitle}>
          Enhance your experience
        </Text>

        {service.addons.map(
          (addon: { name: string; price: number }) => {
            const active = selected.find(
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
      </ScrollView>

      {/* CONTINUE */}
      <TouchableOpacity style={styles.cta} onPress={next}>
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
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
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
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginHorizontal: 16,
    marginBottom: 12,
  },
  addon: {
    backgroundColor: "#FDE7F1",
    padding: 16,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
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
  cta: {
    backgroundColor: "#EC5FA7",
    padding: 16,
    borderRadius: 26,
    alignItems: "center",
    margin: 16,
  },
  ctaText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
