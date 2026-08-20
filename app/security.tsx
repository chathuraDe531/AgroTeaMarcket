import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useRef, useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function SecurityScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const currentColors = Colors[colorScheme];
  const isDark = colorScheme === "dark";

  const DEFAULT_PIN = "020531"; // Replace with secure storage in production

  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);
  const pinInputRef = useRef<TextInput | null>(null);

  const handleVerifyPin = () => {
    setPinError(null);
    if (pin.length !== 6) {
      setPinError("Enter all 6 PIN digits");
      return;
    }
    if (pin === DEFAULT_PIN) {
      router.replace("/(tabs)");
    } else {
      setPinError("Incorrect PIN");
      setPin("");
      pinInputRef.current?.focus();
    }
  };

  const handleBack = () => {
    router.replace('/login');
  };

  const handleSetPinInfo = () => {
    Alert.alert(
      "PIN Info",
      "This demo uses a placeholder PIN '1234'. Replace with secure PIN storage.",
    );
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#121212" : "#F0FFF4" },
      ]}
    >
      <StatusBar style={isDark ? "light" : "dark"} />
      <LinearGradient
        colors={isDark ? ["#121212", "#1B3C23"] : ["#F0FFF4", "#C6F6D5"]}
        style={styles.background}
      >
        <View style={styles.card}>
          <Text style={[styles.title, { color: currentColors.text }]}>
            Agro Tea Market
          </Text>
          <Text
            style={[styles.subtitle, { color: isDark ? "#A5D6A7" : "#006400" }]}
          >
            Enter your PIN code to continue.
          </Text>

          <View style={styles.pinCard}>
            <Text
              style={[styles.pinCardLabel, { color: isDark ? "#EEE" : "#444" }]}
            >
              Enter PIN code
            </Text>
            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.pinBoxes}
              onPress={() => pinInputRef.current?.focus()}
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.pinBox,
                    {
                      borderColor: isDark ? "#4CAF50" : "#2E8B57",
                      backgroundColor: isDark ? "#1E1E1E" : "#F5F5F5",
                    },
                  ]}
                >
                  <Text
                    style={[styles.pinDigit, { color: currentColors.text }]}
                  >
                    {pin[index] ? '●' : ''}
                  </Text>
                </View>
              ))}
            </TouchableOpacity>
            <TextInput
              ref={pinInputRef}
              value={pin}
              onChangeText={(t) => setPin(t.replace(/[^0-9]/g, ""))}
              keyboardType="numeric"
              maxLength={6}
              style={styles.hiddenInput}
              autoFocus
            />
          </View>

          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleVerifyPin}
          >
            <Text style={styles.continueText}>Verify PIN</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.forgotButton}
            onPress={() => router.push("/forgot-password")}
          >
            <Text
              style={[
                styles.forgotText,
                { color: isDark ? "#A5D6A7" : "#2E8B57" },
              ]}
            >
              Forgot password?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text
              style={[
                styles.backText,
                { color: isDark ? "#A5D6A7" : "#006400" },
              ]}
            >
              Back to Login
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, justifyContent: "center", padding: 20 },
  card: { padding: 24, borderRadius: 16, alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
  subtitle: { fontSize: 16, textAlign: "center", marginBottom: 12 },
  noteText: { fontSize: 14 },
  pinInput: {
    marginTop: 12,
    width: "60%",
    textAlign: "center",
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2E8B57",
    fontSize: 18,
    backgroundColor: "transparent",
  },
  pinCard: {
    width: "100%",
    marginTop: 18,
    alignItems: "center",
  },
  pinCardLabel: {
    fontSize: 13,
    marginBottom: 12,
    fontWeight: "600",
  },
  pinBoxes: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  pinBox: {
    width: 48,
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pinDigit: {
    fontSize: 22,
    fontWeight: "700",
  },
  hiddenInput: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0,
  },
  errorText: { color: "#ff6666", marginTop: 8 },
  continueButton: {
    marginTop: 16,
    backgroundColor: "#2E8B57",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 24,
  },
  continueText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  forgotButton: { paddingVertical: 10 },
  forgotText: { fontSize: 14, fontWeight: "600" },
  backButton: { paddingVertical: 6 },
  backText: { fontSize: 14 },
});
