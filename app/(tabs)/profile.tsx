import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  Modal,
  Alert,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

import { Colors } from "@/constants/colors";
import { useUser } from "@/hooks/useUser";
import { auth, db } from "@/config/firebase";
import { signOut } from "firebase/auth";
import { setDoc, doc, serverTimestamp } from "firebase/firestore";

export default function Profile() {
  const user = useUser();

  const [photo, setPhoto] = useState<string | null>(null);
  const [editVisible, setEditVisible] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  /* ---------- AUTH GUARD ---------- */
  useEffect(() => {
    if (user === null) {
      router.replace("/(auth)/login");
    }
  }, [user]);

  /* ---------- SYNC DATA ---------- */
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhone(user.phone || "");
    }
  }, [user]);

  /* ---------- IMAGE PICK ---------- */
  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;

    const res = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!res.canceled) setPhoto(res.assets[0].uri);
  };

  /* ---------- SAVE PROFILE (SAFE) ---------- */
  const saveProfile = async () => {
    if (!auth.currentUser) return;

    await setDoc(
      doc(db, "users", auth.currentUser.uid),
      {
        name,
        phone,
        email: auth.currentUser.email,
        membership: user?.membership ?? "basic",
        walletBalance: user?.walletBalance ?? 0,
        visits: user?.visits ?? 0,
        credits: user?.credits ?? 0,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    setEditVisible(false);
  };

  /* ---------- LOGOUT ---------- */
  const logout = () => {
    Alert.alert("Logout", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await signOut(auth);
          router.replace("/(auth)/login");
        },
      },
    ]);
  };

  /* ---------- LOADING ---------- */
  if (user === undefined) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={{ flex: 1, justifyContent: "center" }}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (!user) return null;

  /* ---------- UI ---------- */
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={pickImage}>
            <Image
              source={
                photo
                  ? { uri: photo }
                  : require("@/assets/images/avatar.png")
              }
              style={styles.avatar}
            />
          </TouchableOpacity>

          <View style={styles.infoBlock}>
            <Text style={styles.name}>{user.name || "Your Name"}</Text>
            <Text style={styles.sub}>
              {user.membership === "gold"
                ? "Aurita Gold Member"
                : "Basic Member"}
            </Text>
            {user.phone ? (
              <Text style={styles.meta}>{user.phone}</Text>
            ) : null}
            {user.email ? (
              <Text style={styles.meta}>{user.email}</Text>
            ) : null}
          </View>

          <TouchableOpacity onPress={() => setEditVisible(true)}>
            <Ionicons name="pencil" size={20} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* GOLD */}
        <LinearGradient colors={["#F6C453", "#E6A83A"]} style={styles.gold}>
          <Ionicons name="star" size={22} color="#fff" />
          <View style={{ marginLeft: 10, flex: 1 }}>
            <Text style={styles.goldTitle}>Aurita Gold</Text>
            <Text style={styles.goldSub}>Unlock premium benefits</Text>
          </View>
          <TouchableOpacity style={styles.upgradeBtn}>
            <Text style={styles.upgradeText}>Upgrade</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* WALLET */}
        <LinearGradient colors={["#F07AA5", "#D94E7A"]} style={styles.wallet}>
          <Text style={styles.walletLabel}>Wallet Balance</Text>
          <Text style={styles.walletAmount}>₹{user.walletBalance ?? 0}</Text>
          <View style={styles.stats}>
            <Text style={styles.stat}>Visits: {user.visits ?? 0}</Text>
            <Text style={styles.stat}>Credits: {user.credits ?? 0}</Text>
          </View>
        </LinearGradient>

        {/* MENU */}
        <View style={styles.menu}>
          <MenuItem label="Notifications" icon="notifications-outline" />
          <MenuItem
            label="Saved Services"
            icon="heart-outline"
            onPress={() => router.push("/saved-services")}
          />
          <MenuItem label="Appointment History" icon="time-outline" />
          <MenuItem label="Offers & Coupons" icon="pricetags-outline" />
          <MenuItem label="Help & Support" icon="help-circle-outline" />
        </View>

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logout} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* EDIT MODAL */}
      <Modal visible={editVisible} transparent animationType="fade">
        <Pressable
          style={styles.modalWrap}
          onPress={() => setEditVisible(false)}
        >
          <Pressable style={styles.modal} onPress={() => {}}>
            <Text style={styles.modalTitle}>Edit Profile</Text>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Name"
              style={styles.input}
            />

            <TextInput
              value={user.email || ""}
              editable={false}
              style={[styles.input, { opacity: 0.6 }]}
            />

            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="Phone"
              style={styles.input}
            />

            <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

/* MENU ITEM */
const MenuItem = ({ label, icon, onPress }: any) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <Ionicons name={icon} size={18} color={Colors.primary} />
    <Text style={styles.menuText}>{label}</Text>
    <Ionicons name="chevron-forward" size={18} color="#999" />
  </TouchableOpacity>
);

/* STYLES (UNCHANGED) */
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF7F9" },
  content: { padding: 20 },

  header: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32 },

  infoBlock: { flex: 1, marginLeft: 14 },
  name: { fontSize: 18, fontWeight: "600" },
  sub: { color: "#777", marginTop: 2 },
  meta: { fontSize: 13, color: "#888", marginTop: 2 },

  gold: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  goldTitle: { color: "#fff", fontWeight: "700" },
  goldSub: { color: "#fff", fontSize: 12 },
  upgradeBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  upgradeText: { color: "#C98A1E", fontWeight: "700" },

  wallet: { borderRadius: 22, padding: 18, marginBottom: 20 },
  walletLabel: { color: "#fff" },
  walletAmount: { color: "#fff", fontSize: 28, fontWeight: "700" },
  stats: { flexDirection: "row", gap: 16, marginTop: 8 },
  stat: { color: "#fff" },

  menu: { backgroundColor: "#fff", borderRadius: 22, paddingVertical: 6 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  menuText: { flex: 1, fontSize: 15 },

  logout: {
    marginTop: 30,
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
    backgroundColor: "#FFECEC",
  },
  logoutText: { color: "#E53935", fontWeight: "700" },

  modalWrap: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  modal: { backgroundColor: "#fff", borderRadius: 20, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: "600", marginBottom: 12 },
  input: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    padding: 14,
    borderRadius: 20,
    marginTop: 10,
  },
  saveText: { color: "#fff", textAlign: "center", fontWeight: "700" },
});
