import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Colors } from "@/constants/colors";
import FAQItem from "@/components/FAQItem";
import ReportIssueModal from "@/components/ReportIssueModal";

// Firebase
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  getDocs,
  limit,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import { signInGuest } from "@/utils/auth";

const FAQS = [
  {
    question: "How do I reschedule my appointment?",
    answer:
      "Go to Bookings → Select appointment → Reschedule. You can reschedule up to 2 hours before your slot.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "Cancellations before 4 hours are fully refundable. Late cancellations may incur a fee.",
  },
  {
    question: "How do I apply a coupon code?",
    answer: "Apply your coupon during checkout on the payment screen.",
  },
  {
    question: "Can I choose my beautician?",
    answer:
      "Yes, you can choose your preferred beautician during booking based on availability.",
  },
];

export default function Support() {
  const [showModal, setShowModal] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.12,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // ✅ LIVE CHAT (REUSE EXISTING CHAT)
  const startLiveChat = async () => {
    try {
      const userId = await signInGuest();

      // 🔍 Check for existing open chat
      const q = query(
        collection(db, "chats"),
        where("userId", "==", userId),
        where("status", "==", "open"),
        limit(1)
      );

      const snap = await getDocs(q);

      if (!snap.empty) {
        router.push({
          pathname: "/chat/[chatId]",
          params: { chatId: snap.docs[0].id },
        });
        return;
      }

      // 🆕 Create new chat
      const chatRef = await addDoc(collection(db, "chats"), {
        userId,
        status: "open",
        createdAt: serverTimestamp(),
      });

      await addDoc(
        collection(db, "chats", chatRef.id, "messages"),
        {
          sender: "agent",
          text: "Hi 👋 Welcome to Aurita Support. How can I help you today?",
          createdAt: serverTimestamp(),
        }
      );

      router.push({
        pathname: "/chat/[chatId]",
        params: { chatId: chatRef.id },
      });
    } catch (e) {
      console.log("Live chat error:", e);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#FFF7F9" }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Support</Text>
        <Text style={styles.subtitle}>We're here to help you</Text>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionCard} onPress={startLiveChat}>
            <Animated.View
              style={[
                styles.iconCircle,
                { backgroundColor: Colors.primary, transform: [{ scale: pulseAnim }] },
              ]}
            >
              <Ionicons name="chatbubble-ellipses" size={22} color="#fff" />
            </Animated.View>
            <Text style={styles.actionTitle}>Live Chat</Text>
            <Text style={styles.online}>Online</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.iconCircle, { backgroundColor: "#D4A84F" }]}>
              <Ionicons name="call" size={22} color="#fff" />
            </View>
            <Text style={styles.actionTitle}>Call Us</Text>
            <Text style={styles.actionSub}>Request callback</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Contact Information</Text>

        <View style={styles.infoCard}>
          <Ionicons name="call-outline" size={20} color={Colors.primary} />
          <View style={styles.infoText}>
            <Text style={styles.infoLabel}>Phone</Text>
            <Text style={styles.infoValue}>+91 98765 43210</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="mail-outline" size={20} color={Colors.primary} />
          <View style={styles.infoText}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>support@aurita.in</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="time-outline" size={20} color={Colors.primary} />
          <View style={styles.infoText}>
            <Text style={styles.infoLabel}>Working Hours</Text>
            <Text style={styles.infoValue}>9 AM - 9 PM, Mon - Sun</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {FAQS.map((faq, index) => (
          <FAQItem key={index} {...faq} />
        ))}
      </ScrollView>

      <TouchableOpacity onPress={() => setShowModal(true)} style={styles.fab}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>

      <ReportIssueModal visible={showModal} onClose={() => setShowModal(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 220, marginTop: 30 },
  title: { fontSize: 28, fontWeight: "700" },
  subtitle: { color: Colors.textLight, marginBottom: 20 },
  actionRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 28 },
  actionCard: {
    width: "48%",
    backgroundColor: Colors.white,
    borderRadius: 22,
    padding: 20,
    alignItems: "center",
    elevation: 4,
    shadowColor:"white",
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  actionTitle: { fontSize: 16, fontWeight: "600" },
  online: { color: Colors.success, marginTop: 4, fontSize: 13 },
  actionSub: { color: Colors.textLight, marginTop: 4, fontSize: 13 },
  sectionTitle: { fontSize: 20, fontWeight: "600", marginBottom: 12 },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.primarySoft,
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
  },
  infoText: { marginLeft: 12 },
  infoLabel: { fontSize: 13, color: Colors.textLight },
  infoValue: { fontSize: 15, fontWeight: "600" },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 150,
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },
});
