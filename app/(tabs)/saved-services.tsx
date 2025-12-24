import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";

import { auth, db } from "@/config/firebase";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function SavedServices() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) return;

    const ref = collection(
      db,
      "users",
      auth.currentUser.uid,
      "savedServices"
    );

    const unsub = onSnapshot(ref, (snap) => {
      setServices(
        snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }))
      );
      setLoading(false);
    });

    return unsub;
  }, []);

  const removeSaved = async (id: string) => {
    if (!auth.currentUser) return;
    await deleteDoc(
      doc(db, "users", auth.currentUser.uid, "savedServices", id)
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Services</Text>
        <View style={{ width: 24 }} />
      </View>

      {services.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="heart-outline" size={42} color="#ec5fa7" />
          <Text style={styles.emptyText}>
            No saved services yet
          </Text>
        </View>
      ) : (
        <FlatList
          data={services}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 120 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.image} style={styles.image} />

              <TouchableOpacity
                style={styles.heart}
                onPress={() => removeSaved(item.id)}
              >
                <Ionicons name="heart" size={18} color="#ec5fa7" />
              </TouchableOpacity>

              <View style={styles.content}>
                <Text style={styles.category}>
                  {item.category?.toUpperCase()}
                </Text>
                <Text style={styles.title}>{item.title}</Text>

                <View style={styles.meta}>
                  <Ionicons name="star" size={14} color="#f4b400" />
                  <Text style={styles.metaText}>
                    {item.rating}
                  </Text>
                  <Ionicons
                    name="time-outline"
                    size={14}
                    color="#777"
                    style={{ marginLeft: 8 }}
                  />
                  <Text style={styles.metaText}>
                    {item.duration}
                  </Text>
                </View>

                <View style={styles.bottom}>
                  <Text style={styles.price}>{item.price}</Text>

                  <TouchableOpacity
                    style={styles.book}
                    onPress={() =>
                      router.push({
                        pathname: "/service/[id]",
                        params: {
                          id: item.id,
                          title: item.title,
                          price: item.price.replace("₹", ""),
                        },
                      })
                    }
                  >
                    <Text style={styles.bookText}>Book</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFF7F9",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    opacity: 0.7,
  },

  emptyText: {
    marginTop: 12,
    fontSize: 16,
    color: "#555",
  },

  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: "#fff",
    borderRadius: 22,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: 140,
  },

  heart: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 20,
  },

  content: {
    padding: 14,
  },

  category: {
    fontSize: 11,
    color: "#ec5fa7",
    marginBottom: 4,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },

  meta: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  metaText: {
    fontSize: 12,
    marginLeft: 4,
    color: "#555",
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    fontSize: 18,
    fontWeight: "700",
  },

  book: {
    backgroundColor: "#fde7f1",
    paddingHorizontal: 18,
    paddingVertical: 6,
    borderRadius: 20,
  },

  bookText: {
    color: "#ec5fa7",
    fontWeight: "600",
  },
});
