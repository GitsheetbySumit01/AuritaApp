import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

/**
 * 👉 Put your images in assets/images/
 */
const images = [
  require("../../assets/images/image1.jpg"),
  require("../../assets/images/image2.avif"),
  require("../../assets/images/image3.jpg"),
];

export default function ImageCarousel() {
  const [index, setIndex] = useState(0);

  // ✅ RN-safe interval ref (VERY IMPORTANT)
  const intervalRef = useRef<number | null>(null);

  // 🔁 Auto slide on mount
  useEffect(() => {
    startAutoSlide();
    return stopAutoSlide;
  }, []);

  const startAutoSlide = () => {
    stopAutoSlide(); // prevent multiple intervals
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const nextImage = () => {
    setIndex((prev) => (prev + 1) % images.length);
    startAutoSlide(); // reset timer
  };

  const prevImage = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
    startAutoSlide(); // reset timer
  };

  return (
    <View style={styles.container}>
      {/* Image */}
      <Image source={images[index]} style={styles.image} />

      {/* Left Button */}
      <TouchableOpacity style={styles.leftBtn} onPress={prevImage}>
        <Ionicons name="chevron-back" size={26} color="white" />
      </TouchableOpacity>

      {/* Right Button */}
      <TouchableOpacity style={styles.rightBtn} onPress={nextImage}>
        <Ionicons name="chevron-forward" size={26} color="white" />
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    width: "90%",
    height: 180,
    borderRadius: 18,
    overflow: "hidden",
    alignSelf: "center",
    marginTop: 20,

    // soft outer shadow
    shadowColor: "#c08ebaff",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  leftBtn: {
    position: "absolute",
    left: 10,
    top: "50%",
    transform: [{ translateY: -20 }],
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 20,
    padding: 6,
  },

  rightBtn: {
    position: "absolute",
    right: 10,
    top: "50%",
    transform: [{ translateY: -20 }],
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 20,
    padding: 6,
  },
});

