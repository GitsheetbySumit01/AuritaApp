import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useCart } from "@/context/CardContext";

const dates = [
  { day: "SUN", date: 14 },
  { day: "MON", date: 15 },
  { day: "TUE", date: 16 },
  { day: "WED", date: 17 },
  { day: "THU", date: 18 },
];

const times = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
];

export default function DateTimeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { updateCartItem } = useCart();

  const [selectedDate, setSelectedDate] = useState(16);
  const [selectedTime, setSelectedTime] = useState("10:00 AM");

  const handleContinue = () => {
    updateCartItem(id, {
      booking: {
        date: `16 Dec 2025`,
        time: selectedTime,
        step: 2,
        completed: false,
      },
    });

    router.push(`/booking/stylist?id=${id}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Appointment</Text>
      </View>

      {/* Progress */}
      <View style={styles.progress}>
        <View style={styles.activeDot} />
        <View style={styles.line} />
        <View style={styles.dot} />
        <View style={styles.line} />
        <View style={styles.dot} />
      </View>

      <ScrollView>
        {/* Date */}
        <Text style={styles.sectionTitle}>Select Date</Text>
        <View style={styles.row}>
          {dates.map((d) => (
            <TouchableOpacity
              key={d.date}
              style={[
                styles.dateChip,
                selectedDate === d.date && styles.activeChip,
              ]}
              onPress={() => setSelectedDate(d.date)}
            >
              <Text
                style={[
                  styles.day,
                  selectedDate === d.date && styles.activeText,
                ]}
              >
                {d.day}
              </Text>
              <Text
                style={[
                  styles.date,
                  selectedDate === d.date && styles.activeText,
                ]}
              >
                {d.date}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Time */}
        <Text style={styles.sectionTitle}>Select Time</Text>
        <View style={styles.timeGrid}>
          {times.map((t) => (
            <TouchableOpacity
              key={t}
              style={[
                styles.timeChip,
                selectedTime === t && styles.activeChip,
              ]}
              onPress={() => setSelectedTime(t)}
            >
              <Text
                style={[
                  styles.timeText,
                  selectedTime === t && styles.activeText,
                ]}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Continue */}
      <TouchableOpacity style={styles.cta} onPress={handleContinue}>
        <Text style={styles.ctaText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF7F9" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  headerTitle: { fontSize: 18, fontWeight: "600" },

  progress: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  dot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#E5E5E5",
  },
  activeDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#EC5FA7",
  },
  line: {
    width: 50,
    height: 2,
    backgroundColor: "#EC5FA7",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginHorizontal: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 24,
  },
  dateChip: {
    width: 60,
    height: 70,
    borderRadius: 18,
    backgroundColor: "#F3F3F3",
    alignItems: "center",
    justifyContent: "center",
  },
  activeChip: {
    backgroundColor: "#EC5FA7",
  },
  day: { fontSize: 12, color: "#777" },
  date: { fontSize: 18, fontWeight: "600", color: "#333" },
  activeText: { color: "#fff" },

  timeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingHorizontal: 16,
  },
  timeChip: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 18,
    backgroundColor: "#F3F3F3",
  },
  timeText: { fontWeight: "500" },

  cta: {
    backgroundColor: "#EC5FA7",
    margin: 16,
    padding: 16,
    borderRadius: 28,
    alignItems: "center",
  },
  ctaText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
