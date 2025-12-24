import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useCart } from "@/context/CardContext";

const GST_PERCENT = 0.18;
const CONVENIENCE_FEE = 49;

export default function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();

  const [coupon, setCoupon] = useState("");
  const [couponMsg, setCouponMsg] = useState("");
  const [discount, setDiscount] = useState(0);

  /* ---------------- PRICE CALCULATIONS ---------------- */

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const addonsTotal =
        item.addons?.reduce((a, b) => a + b.price, 0) ?? 0;
      return sum + (item.price + addonsTotal) * item.qty;
    }, 0);
  }, [cart]);

  const gst = Math.round(subtotal * GST_PERCENT);
  const grandTotal =
    subtotal + gst + (cart.length > 0 ? CONVENIENCE_FEE : 0) - discount;

  /* ---------------- COUPON ---------------- */

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "GLOW100") {
      setDiscount(100);
      setCouponMsg("Coupon applied successfully 🎉");
    } else {
      setDiscount(0);
      setCouponMsg("Invalid coupon");
    }
  };

  /* ---------------- EMPTY CART ---------------- */

  if (cart.length === 0) {
    return (
      <View style={styles.empty}>
        <Ionicons name="cart-outline" size={80} color="#ccc" />
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySub}>
          Looks like you haven’t added any services yet
        </Text>
      </View>
    );
  }

  /* ---------------- CART UI ---------------- */

  return (
    <ScrollView style={styles.bg}>
      <Text style={styles.title}>Your Cart</Text>

      {cart.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image source={item.image} style={styles.image} />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.title}</Text>

            {item.addons.map((a) => (
              <Text key={a.name} style={styles.addon}>
                + {a.name} (₹{a.price})
              </Text>
            ))}

            <View style={styles.qtyRow}>
              <TouchableOpacity onPress={() => decreaseQty(item.id)}>
                <Ionicons name="remove-circle-outline" size={22} />
              </TouchableOpacity>

              <Text style={styles.qty}>{item.qty}</Text>

              <TouchableOpacity onPress={() => increaseQty(item.id)}>
                <Ionicons name="add-circle-outline" size={22} />
              </TouchableOpacity>

              <TouchableOpacity
                style={{ marginLeft: "auto" }}
                onPress={() => removeFromCart(item.id)}
              >
                <Ionicons name="trash-outline" size={20} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}

      {/* COUPON */}
      <View style={styles.couponBox}>
        <TextInput
          placeholder="Enter coupon code"
          value={coupon}
          onChangeText={setCoupon}
          style={styles.couponInput}
        />
        <TouchableOpacity onPress={applyCoupon}>
          <Text style={styles.apply}>Apply</Text>
        </TouchableOpacity>
      </View>

      {couponMsg ? <Text style={styles.couponMsg}>{couponMsg}</Text> : null}

      {/* PRICE SUMMARY */}
      <View style={styles.summary}>
        <Row label="Subtotal" value={`₹${subtotal}`} />
        <Row label="GST (18%)" value={`₹${gst}`} />
        <Row label="Convenience Fee" value={`₹${CONVENIENCE_FEE}`} />
        {discount > 0 && (
          <Row label="Discount" value={`- ₹${discount}`} />
        )}

        <View style={styles.divider} />

        <Row
          label="Total"
          value={`₹${grandTotal}`}
          bold
        />
      </View>

      {/* CHECKOUT */}
      <TouchableOpacity style={styles.checkout}>
        <Text style={styles.checkoutText}>Proceed to Payment</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ---------------- SMALL ROW COMPONENT ---------------- */

const Row = ({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) => (
  <View style={styles.row}>
    <Text style={[styles.rowText, bold && styles.bold]}>
      {label}
    </Text>
    <Text style={[styles.rowText, bold && styles.bold]}>
      {value}
    </Text>
  </View>
);

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  bg: { backgroundColor: "#FFF7F9", padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 16 },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF7F9",
  },
  emptyTitle: { fontSize: 18, fontWeight: "600", marginTop: 10 },
  emptySub: { color: "#777", marginTop: 4 },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    gap: 12,
  },
  image: { width: 70, height: 70, borderRadius: 12 },
  name: { fontWeight: "600", marginBottom: 4 },
  addon: { fontSize: 12, color: "#666" },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 12,
  },
  qty: { fontWeight: "600" },

  couponBox: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    marginTop: 16,
    alignItems: "center",
  },
  couponInput: { flex: 1 },
  apply: { color: "#EC5FA7", fontWeight: "600" },
  couponMsg: { marginTop: 6, color: "#EC5FA7" },

  summary: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  rowText: { color: "#333" },
  bold: { fontWeight: "700" },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 8,
  },

  checkout: {
    backgroundColor: "#EC5FA7",
    padding: 16,
    borderRadius: 24,
    alignItems: "center",
    marginTop: 20,
  },
  checkoutText: { color: "#fff", fontWeight: "700" },
});
