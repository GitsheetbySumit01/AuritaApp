import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth, db } from "@/config/firebase";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Colors } from "@/constants/colors";
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  /* ---------------- LOGIN HANDLER ---------------- */
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Missing details", "Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      // 🔥 Clear anonymous session if exists
      if (auth.currentUser?.isAnonymous) {
        await signOut(auth);
      }

      // 🔐 Email/password login
      const cred = await signInWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password
      );

      const uid = cred.user.uid;

      // 🔥 Ensure Firestore user doc exists
      const userRef = doc(db, "users", uid);
      const snap = await getDoc(userRef);

      if (!snap.exists()) {
        await setDoc(userRef, {
          email: cred.user.email,
          name: "",
          phone: "",
          membership: "basic",
          walletBalance: 0,
          visits: 0,
          credits: 0,
          createdAt: serverTimestamp(),
        });
      }

      // ✅ IMPORTANT: FORCE NAVIGATION AFTER LOGIN
      router.replace("/(tabs)");

    } catch (err: any) {
      Alert.alert("Login failed", err.code || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          {/* HEADER */}
          <Text style={styles.logo}>AURITA</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

          {/* EMAIL */}
          <TextInput
            placeholder="Email"
            placeholderTextColor="#999"
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          {/* PASSWORD */}
          <TextInput
            placeholder="Password"
            placeholderTextColor="#999"
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {/* LOGIN BUTTON */}
          <TouchableOpacity
            disabled={loading}
            onPress={handleLogin}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={["#F06292", "#EC407A"]}
              style={styles.button}
            >
              <Text style={styles.buttonText}>
                {loading ? "Signing in..." : "Login"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* ---------------- STYLES (UNCHANGED) ---------------- */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFF7F9",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  logo: {
    fontSize: 34,
    fontWeight: "800",
    color: Colors.primary,
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    textAlign: "center",
    color: Colors.textLight,
    marginBottom: 32,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#F3D6DE",
  },
  button: {
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
