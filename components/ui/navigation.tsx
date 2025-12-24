import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, usePathname } from "expo-router";
import { useCart } from "@/context/CardContext";

export type Tab =
  | "Home"
  | "Services"
  | "Cart"
  | "Bookings"
  | "Support"
  | "Profile";

export default function Navigation() {
  const pathname = usePathname();
  const { cart } = useCart();

  const currentTab: Tab =
    pathname.startsWith("/services")
      ? "Services"
      : pathname.startsWith("/cart")
      ? "Cart"
      : pathname.startsWith("/bookings")
      ? "Bookings"
      : pathname.startsWith("/support")
      ? "Support"
      : pathname.startsWith("/profile")
      ? "Profile"
      : "Home";

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <TabItem
          label="Home"
          icon="home-outline"
          active={currentTab === "Home"}
          onPress={() => router.replace("/")}
        />

        <TabItem
          label="Services"
          icon="grid-outline"
          active={currentTab === "Services"}
          onPress={() => router.replace("/services")}
        />

        {/* 🛒 CART TAB */}
        <TouchableOpacity
          style={styles.tab}
          activeOpacity={0.8}
          onPress={() => router.replace("/cart")}
        >
          <View
            style={[
              styles.iconCircle,
              currentTab === "Cart" && styles.activeCircle,
            ]}
          >
            <Ionicons
              name="cart-outline"
              size={20}
              color={currentTab === "Cart" ? "white" : "#888"}
            />

            {cart.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cart.length}</Text>
              </View>
            )}
          </View>

          <Text
            style={[
              styles.label,
              currentTab === "Cart" && styles.activeLabel,
            ]}
          >
            Cart
          </Text>
        </TouchableOpacity>

        <TabItem
          label="Bookings"
          icon="calendar-outline"
          active={currentTab === "Bookings"}
          onPress={() => router.replace("/bookings")}
        />

        <TabItem
          label="Support"
          icon="chatbubble-outline"
          active={currentTab === "Support"}
          onPress={() => router.replace("/support")}
        />

        <TabItem
          label="Profile"
          icon="person-outline"
          active={currentTab === "Profile"}
          onPress={() => router.replace("/profile")}
        />
      </View>
    </View>
  );
}

/* ---------------- TAB ITEM ---------------- */

function TabItem({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: any;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.tab}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.iconCircle, active && styles.activeCircle]}>
        <Ionicons
          name={icon}
          size={20}
          color={active ? "white" : "#888"}
        />
      </View>
      <Text style={[styles.label, active && styles.activeLabel]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 16,
    width: "100%",
    alignItems: "center",
    marginBottom: "5%",
  },

  container: {
    width: "94%",
    height: 72,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius: 28,

    backgroundColor: "rgba(255,255,255,0.7)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",

    shadowColor: "#ffffffff",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 12,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  iconCircle:{
    height: 36,
    width: 36,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 2,
  },

  activeCircle: {
    backgroundColor: "#ec5fa7",
    borderRadius: 100,
  },

  label: {
    fontSize: 11,
    color: "#888",
  },

  activeLabel: {
    color: "#ec5fa7",
    fontWeight: "600",
},

  badge: {
    position: "absolute",
    top: -6,
    right: -8,
    backgroundColor: "#ec5fa7",
    borderRadius: 10,
    paddingHorizontal: 6,
    minWidth: 18,
    alignItems: "center",
   },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
});
