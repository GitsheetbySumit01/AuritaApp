import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import Location from "@/components/ui/locationScreen";
import ImageCarousel from "@/components/ui/imageToggle";
import Categories from "@/components/ui/Categories";
import Services from "@/components/ui/serviceCard";
import Premium from "@/components/ui/premium";
import TrendingOffers from "@/components/ui/TrendingOffers";

/* 🔁 Search hint text */
const hints = [
  '"Search hair care services"',
  '"Find skin treatments"',
  '"Book bridal packages"',
  '"Explore nail art designs"',
  '"Relax with spa services"',
];

export default function HomeScreen() {
  const [searchText, setSearchText] = useState("");
  const [hintIndex, setHintIndex] = useState(0);

  // 🔁 Rotate hint text automatically
  useEffect(() => {
    if (searchText.length > 0) return;

    const interval = setInterval(() => {
      setHintIndex((prev) => (prev + 1) % hints.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [searchText]);

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.mainBg}>
        {/* Location */}
        <Location />

        {/* Header */}
        <View style={styles.nameContainer}>
          <Text style={styles.name}>AURITA</Text>
          <View style={styles.notifyCircle}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color="black"
            />
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInner}>
            <View style={styles.searchIcon}>
              <Ionicons
                name="search-outline"
                size={20}
                color="rgba(106, 6, 96, 0.5)"
              />
            </View>

            <View style={styles.inputWrapper}>
              {searchText.length === 0 && (
                <Text style={styles.rotatingHint}>
                  {hints[hintIndex]}
                </Text>
              )}

              <TextInput
                value={searchText}
                onChangeText={setSearchText}
                style={styles.searchInput}
              />
            </View>
          </View>
        </View>

        {/* Content */}
        <ImageCarousel />
        <Categories />
        <Services />
        <TrendingOffers/>
        <Premium />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    paddingBottom: 120, // 👈 space for bottom nav
  },

  mainBg: {
    backgroundColor: "rgba(255, 192, 203, 0.3)",
    width: "100%",
  },

  name: {
    fontSize: 30,
    color: "#bc089f",
    fontWeight: "bold",
    fontFamily: "sans-serif",
  },

  nameContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 8,
  },

  notifyCircle: {
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },

  searchContainer: {
    marginTop: 16,
    width: "100%",
    alignItems: "center",
  },

  searchInner: {
    flexDirection: "row",
    alignItems: "center",
    width: "90%",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.7)",
    elevation: 10,
    shadowColor: "white",
  },

  searchIcon: {
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: "rgba(247, 141, 157, 0.35)",
    justifyContent: "center",
    alignItems: "center",
  },

  inputWrapper: {
    flex: 1,
    marginLeft: 8,
    justifyContent: "center",
  },

  rotatingHint: {
    position: "absolute",
    fontSize: 16,
    color: "rgba(0,0,0,0.45)",
  },

  searchInput: {
    fontSize: 16,
    color: "#000",
    padding: 0,
  },
});
