import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useCart } from "@/context/CardContext";

export default function BookingSummary() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { cart, updateCartItem, removeFromCart } = useCart();

  const item = cart.find((c) => c.id === id);

  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "CARD" | "NET">("UPI");
  const [upiId, setUpiId] = useState("");
  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
  });

  if (!item) {
    return (
      <View style={styles.center}>
        <Text>No booking found</Text>
      </View>
    );
  }

  const addonsTotal = item.addons.reduce((s, a) => s + a.price, 0);
  const subtotal = item.price + addonsTotal;
  const gst = Math.round(subtotal * 0.18);
  const convenienceFee = 49;
  const total = subtotal + gst + convenienceFee;

  const confirmBooking = () => {
    updateCartItem(id, {
      booking: {
        completed: true,
        paymentMethod,
      },
    });

    router.replace("/(tabs)/bookings");
  };

  return (
    <View style={styles.bg}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Booking Summary</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 160 }}>
        {/* SUMMARY */}
        <View style={styles.card}>
          <Row label="Service" value={item.title} />
          <Row label="Date" value={item.booking.date || "16 Dec 2025"} />
          <Row label="Time" value={item.booking.time || "10:00 AM"} />
          <Row label="Stylist" value={item.booking.stylist?.name} />
        </View>

        {/* PAYMENT DETAILS */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Details</Text>
          <Row label={item.title} value={`₹${item.price}`} />
          {item.addons.map((a) => (
            <Row key={a.name} label={a.name} value={`₹${a.price}`} />
          ))}
          <Divider />
          <Row label="Subtotal" value={`₹${subtotal}`} />
          <Row label="GST (18%)" value={`₹${gst}`} />
          <Row label="Convenience Fee" value={`₹${convenienceFee}`} />
          <Divider />
          <Row label="Total" value={`₹${total}`} bold highlight />
        </View>

        {/* PAYMENT METHODS */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Method</Text>

          {/* UPI */}
          <PaymentOption
            title="UPI (GPay, PhonePe, Paytm)"
            active={paymentMethod === "UPI"}
            onPress={() => setPaymentMethod("UPI")}
          />
          {paymentMethod === "UPI" && (
            <TextInput
              placeholder="Enter UPI ID"
              value={upiId}
              onChangeText={setUpiId}
              style={styles.input}
            />
          )}

          {/* CARD */}
          <PaymentOption
            title="Credit / Debit Card"
            active={paymentMethod === "CARD"}
            onPress={() => setPaymentMethod("CARD")}
          />
          {paymentMethod === "CARD" && (
            <View>
              <TextInput
                placeholder="Card Number"
                style={styles.input}
                keyboardType="numeric"
                value={card.number}
                onChangeText={(t) => setCard({ ...card, number: t })}
              />
              <View style={{ flexDirection: "row", gap: 10 }}>
                <TextInput
                  placeholder="MM/YY"
                  style={[styles.input, { flex: 1 }]}
                  value={card.expiry}
                  onChangeText={(t) => setCard({ ...card, expiry: t })}
                />
                <TextInput
                  placeholder="CVV"
                  style={[styles.input, { flex: 1 }]}
                  secureTextEntry
                  value={card.cvv}
                  onChangeText={(t) => setCard({ ...card, cvv: t })}
                />
              </View>
            </View>
          )}

          {/* NET BANKING */}
          <PaymentOption
            title="Net Banking / Wallets"
            active={paymentMethod === "NET"}
            onPress={() => setPaymentMethod("NET")}
          />
        </View>

        {/* REMOVE */}
        <TouchableOpacity
          style={styles.remove}
          onPress={() => {
            removeFromCart(id);
            router.back();
          }}
        >
          <Text style={styles.removeText}>Remove from cart</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* PAY */}
      <TouchableOpacity style={styles.cta} onPress={confirmBooking}>
        <Text style={styles.ctaText}>Pay ₹{total}</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ---------- SMALL COMPONENTS ---------- */

const PaymentOption = ({ title, active, onPress }: any) => (
  <TouchableOpacity
    onPress={onPress}
    style={[
      styles.paymentOption,
      active && styles.paymentActive,
    ]}
  >
    <Text style={{ fontWeight: "600" }}>{title}</Text>
  </TouchableOpacity>
);

const Row = ({ label, value, bold, highlight }: any) => (
  <View style={styles.row}>
    <Text style={[styles.label, bold && { fontWeight: "700" }]}>{label}</Text>
    <Text
      style={[
        styles.value,
        bold && { fontWeight: "700" },
        highlight && { color: "#EC5FA7" },
      ]}
    >
      {value}
    </Text>
  </View>
);

const Divider = () => <View style={styles.divider} />;

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: "#FFF7F9" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  header: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16 },
  headerTitle: { fontSize: 18, fontWeight: "600" },

  card: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 10,
  },

  sectionTitle: { fontWeight: "700", marginBottom: 10 },

  row: { flexDirection: "row", justifyContent: "space-between", marginVertical: 6 },
  label: { color: "#555" },
  value: { color: "#111" },

  divider: { height: 1, backgroundColor: "#EEE", marginVertical: 10 },

  paymentOption: {
    padding: 14,
    borderRadius: 16,
    backgroundColor: "#FDE7F1",
    marginBottom: 8,
  },
  paymentActive: {
    borderWidth: 2,
    borderColor: "#EC5FA7",
    backgroundColor: "#FFE4F0",
  },

  input: {
    backgroundColor: "#F9F9F9",
    padding: 12,
    borderRadius: 14,
    marginTop: 8,
    marginBottom: 10,
  },

  remove: { alignItems: "center", marginTop: 10 },
  removeText: { color: "#EC5FA7", fontWeight: "600" },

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
  ctaText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
