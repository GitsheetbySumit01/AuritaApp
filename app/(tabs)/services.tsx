import React, { useMemo, useState, useEffect } from "react";
import { useLocalSearchParams, router } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
  FlatList,
  Modal,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { auth, db } from "@/config/firebase";
import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { servicesData as realServices } from "@/data/servicesData";

/* ------------------ CATEGORIES ------------------ */
const categories = [
  "All",
  "Hair",
  "Skin",
  "Makeup",
  "Spa",
  "Bridal",
  "Nails",
];

/* ------------------ IMAGES ------------------ */
const images = [
  require("../../assets/images/image1.jpg"),
  require("../../assets/images/image2.avif"),
  require("../../assets/images/image3.jpg"),
];

/* ------------------ GENERATED SERVICES (KEEP ALL) ------------------ */
const serviceTemplates: any = {
  Hair: ["Hair Cut", "Hair Coloring", "Hair Spa", "Keratin Treatment"],
  Skin: ["Signature Facial", "Hydra Facial", "Gold Facial"],
  Makeup: ["Party Makeup", "HD Makeup", "Airbrush Makeup"],
  Spa: ["Swedish Massage", "Aroma Therapy", "Deep Tissue Massage"],
  Bridal: ["Bridal Makeup", "Pre Bridal Package"],
  Nails: ["Gel Nails", "Acrylic Nails", "Nail Art"],
};

const services = Object.entries(serviceTemplates).flatMap(
  ([category, list]: any, catIndex) =>
    list.map((title: string, index: number) => {
      const id = `${category}-${index}`;
      const real = realServices[id];

      return {
        id,
        category,
        title,
        rating: real?.rating ?? (4.6 + (index % 3) * 0.1).toFixed(1),
        duration: real?.duration ?? `${45 + index * 10} min`,
        priceValue: real?.price ?? 999 + index * 300,
        price: `₹${real?.price ?? 999 + index * 300}`,
        image: real?.image ?? images[(index + catIndex) % images.length],
        popular: index % 2 === 0,
        hasRealData: !!real,
      };
    })
);

export default function ServicesScreen() {
  const { category } = useLocalSearchParams<{ category?: string }>();

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<string[]>([]);

  const [filterVisible, setFilterVisible] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);

  /* ------------------ ROUTE CATEGORY ------------------ */
  useEffect(() => {
    if (category && categories.includes(category)) {
      setActiveCategory(category);
    }
  }, [category]);

  /* ------------------ FILTER ------------------ */
  const filteredServices = useMemo(() => {
    return services.filter((item) => {
      const catMatch =
        activeCategory === "All" || item.category === activeCategory;

      const searchMatch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const priceMatch =
        item.priceValue >= minPrice && item.priceValue <= maxPrice;

      return catMatch && searchMatch && priceMatch;
    });
  }, [activeCategory, search, minPrice, maxPrice]);

  /* ------------------ SAVE / UNSAVE ------------------ */
  const toggleSave = async (item: any) => {
    if (!auth.currentUser) return;

    const ref = doc(
      db,
      "users",
      auth.currentUser.uid,
      "savedServices",
      item.id
    );

    if (saved.includes(item.id)) {
      await deleteDoc(ref);
      setSaved((prev) => prev.filter((i) => i !== item.id));
    } else {
      await setDoc(ref, item);
      setSaved((prev) => [...prev, item.id]);
    }
  };

  return (
    <>
      <ScrollView contentContainerStyle={{ paddingBottom: 160 }}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Our Services</Text>

          <TouchableOpacity
            style={styles.cart}
            onPress={() => router.replace("/cart")}
          >
            <Ionicons name="cart-outline" size={22} color="#ec5fa7" />
          </TouchableOpacity>
        </View>

        {/* SEARCH */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={18} color="#999" />
            <TextInput
              placeholder="Search services..."
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <TouchableOpacity onPress={() => setFilterVisible(true)}>
            <Ionicons name="filter-outline" size={22} />
          </TouchableOpacity>
        </View>

        {/* CATEGORIES */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveCategory(cat)}
              style={[
                styles.categoryChip,
                activeCategory === cat && styles.categoryActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === cat && styles.categoryTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* GRID */}
        <FlatList
          data={filteredServices}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          renderItem={({ item }) => (
            <View style={styles.container}>
              <View style={styles.card}>
                <Image source={item.image} style={styles.cardImage} />

                <TouchableOpacity
                  style={styles.heart}
                  onPress={() => toggleSave(item)}
                >
                  <Ionicons
                    name={
                      saved.includes(item.id)
                        ? "heart"
                        : "heart-outline"
                    }
                    size={18}
                    color="#ec5fa7"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cardContent}
                  onPress={() =>
                    router.push({
                      pathname: "/service/[id]",
                      params: { id: item.id },
                    })
                  }
                >
                  <Text style={styles.categoryLabel}>
                    {item.category.toUpperCase()}
                  </Text>
                  <Text style={styles.cardTitle}>{item.title}</Text>

                  <View style={styles.meta}>
                    <Ionicons name="star" size={14} color="#f4b400" />
                    <Text style={styles.metaText}>{item.rating}</Text>
                  </View>

                  <View style={styles.bottomRow}>
                    <Text style={styles.price}>{item.price}</Text>
                    <View style={styles.bookBtn}>
                      <Text style={styles.bookText}>Book</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </ScrollView>

      {/* FILTER MODAL */}
      <Modal transparent visible={filterVisible} animationType="fade">
        <View style={styles.modalWrap}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Filter by Price</Text>

            <TextInput
              placeholder="Min Price"
              keyboardType="numeric"
              value={String(minPrice)}
              onChangeText={(v) => setMinPrice(Number(v))}
              style={styles.modalInput}
            />

            <TextInput
              placeholder="Max Price"
              keyboardType="numeric"
              value={String(maxPrice)}
              onChangeText={(v) => setMaxPrice(Number(v))}
              style={styles.modalInput}
            />

            <TouchableOpacity
              style={styles.applyBtn}
              onPress={() => setFilterVisible(false)}
            >
              <Text style={styles.applyText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

/* ------------------ STYLES (UNCHANGED) ------------------ */
const styles = StyleSheet.create({
  container: { width: "50%", alignItems: "center" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    marginTop: 16,
  },
  headerTitle: { fontSize: 20, fontWeight: "600" },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#f2f2f2",
    borderRadius: 16,
    paddingHorizontal: 12,
    height: 44,
    alignItems: "center",
  },
  searchInput: { flex: 1, marginLeft: 8 },
  cart: {
    marginLeft: 12,
    height: 44,
    width: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#ec5fa7",
    alignItems: "center",
    justifyContent: "center",
  },
  categoryScroll: { paddingLeft: 16, marginBottom: 16 },
  categoryChip: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    marginRight: 10,
  },
  categoryActive: {
    backgroundColor: "#ec5fa7",
    borderColor: "#ec5fa7",
  },
  categoryText: { color: "#333" },
  categoryTextActive: { color: "#fff", fontWeight: "600" },
  card: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 16,
    overflow: "hidden",
  },
  cardImage: { height: 120, width: "100%" },
  heart: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 6,
  },
  cardContent: { padding: 12 },
  categoryLabel: {
    fontSize: 11,
    color: "#ec5fa7",
    marginBottom: 4,
  },
  cardTitle: { fontSize: 15, fontWeight: "600" },
  meta: { flexDirection: "row", alignItems: "center", marginVertical: 6 },
  metaText: { marginLeft: 4, fontSize: 12 },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: { fontSize: 17, fontWeight: "700" },
  bookBtn: {
    backgroundColor: "#fde7f1",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  bookText: { color: "#ec5fa7", fontWeight: "600" },

  modalWrap: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: "600", marginBottom: 12 },
  modalInput: {
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  applyBtn: {
    backgroundColor: "#ec5fa7",
    padding: 14,
    borderRadius: 20,
    marginTop: 6,
  },
  applyText: { color: "#fff", textAlign: "center", fontWeight: "700" },
});
