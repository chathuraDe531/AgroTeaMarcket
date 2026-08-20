import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image } from "expo-image";
import React, { useState, useRef } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useAuth } from "../context/AuthContext";

const { width } = Dimensions.get("window");

function BrandHeader() {
  const logoSize = Math.min(width * 0.65, 240);

  return (
    <View style={styles.brandSection}>
      <View style={[styles.brandLogoWrapper, { width: logoSize, height: logoSize }]}>
        <Image
          source={require("../assets/images/agro-tea-market-logo.png")}
          style={styles.brandLogo}
          contentFit="contain"
          priority="high"
        />
      </View>
    </View>
  );
}

export default function LoginScreen() {
  const { signIn, signInWithPhone, loading } = useAuth();
  const colorScheme = useColorScheme() ?? "light";
  const currentColors = Colors[colorScheme];
  const isDark = colorScheme === "dark";
  const [identifier, setIdentifier] = useState(""); // Can be email or phone
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const identifierInputRef = useRef<TextInput>(null);
  const passwordInputRef = useRef<TextInput>(null);

  const handleLogin = async () => {
    // After login, go to security check page before entering the app
    router.replace("/security");
  };

  const handleSignUp = () => {
    router.push("/signup");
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
        colors={
          isDark
            ? ["#121212", "#1B3C23", "#081108"]
            : ["#F0FFF4", "#C6F6D5", "#9AE6B4"]
        }
        style={styles.background}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brandContainer}>
            <BrandHeader />
          </View>

          <View style={styles.card}>
            {/* Email/Phone Field */}
            <Text
              style={[styles.label, { color: isDark ? "#A5D6A7" : "#006400" }]}
            >
              Email or Phone Number
            </Text>
            <Pressable
              style={[
                styles.inputContainer,
                {
                  backgroundColor: isDark ? "#1E1E1E" : "#F0FFF4",
                  borderColor: isDark ? "#333" : "#2E8B57",
                },
              ]}
              onPress={() => identifierInputRef.current?.focus()}
            >
              <TextInput
                ref={identifierInputRef}
                style={[styles.input, { color: currentColors.text }]}
                placeholder=""
                placeholderTextColor={isDark ? "#666" : "#AAA"}
                value={identifier}
                onChangeText={setIdentifier}
                keyboardType="default"
                autoCapitalize="none"
              />
              <FontAwesome
                name="user"
                size={20}
                color="#00C853"
                style={styles.icon}
              />
            </Pressable>

            {/* Password Field */}
            <Text
              style={[styles.label, { color: isDark ? "#A5D6A7" : "#006400" }]}
            >
              Password
            </Text>
            <Pressable
              style={[
                styles.inputContainer,
                {
                  backgroundColor: isDark ? "#1E1E1E" : "#F0FFF4",
                  borderColor: isDark ? "#333" : "#2E8B57",
                },
              ]}
              onPress={() => passwordInputRef.current?.focus()}
            >
              <TextInput
                ref={passwordInputRef}
                style={[styles.input, { color: currentColors.text }]}
                placeholder=""
                placeholderTextColor={isDark ? "#666" : "#AAA"}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
              <Ionicons
                name="key"
                size={20}
                color="#00C853"
                style={styles.icon}
              />
            </Pressable>

            {/* Forget Password */}
            <TouchableOpacity
              style={styles.forgotPasswordContainer}
              onPress={() => router.push("/forgot-password")}
            >
              <Text
                style={[
                  styles.forgotPasswordText,
                  { color: isDark ? "#A5D6A7" : "#006400" },
                ]}
              >
                Forget Password
              </Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                isLoading && styles.loginButtonDisabled,
              ]}
              onPress={handleLogin}
              disabled={isLoading}
            >
              <LinearGradient
                colors={["#98D8A1", "#7AC285"]}
                style={styles.loginGradient}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.loginButtonText}>Log In</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* OR Separator */}
            <View style={styles.orContainer}>
              <View
                style={[
                  styles.line,
                  { backgroundColor: isDark ? "#333" : "#2E8B57" },
                ]}
              />
              <Text
                style={[styles.orText, { color: isDark ? "#888" : "#006400" }]}
              >
                or
              </Text>
              <View
                style={[
                  styles.line,
                  { backgroundColor: isDark ? "#333" : "#2E8B57" },
                ]}
              />
            </View>

            {/* Sign Up Link */}
            <TouchableOpacity
              onPress={handleSignUp}
              style={styles.signupContainer}
            >
              <Text
                style={[
                  styles.signupText,
                  { color: isDark ? "#A5D6A7" : "#006400" },
                ]}
              >
                You Don't have an Account
              </Text>
              <View
                style={[
                  styles.signupUnderline,
                  { backgroundColor: isDark ? "#A5D6A7" : "#006400" },
                ]}
              />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  brandContainer: {
    alignItems: "center",
    marginBottom: 10,
  },
  brandSection: {
    alignItems: "center",
    width: "100%",
  },
  brandLogoWrapper: {
  },
  brandLogo: {
    width: "100%",
    height: "100%",
  },
  card: {
    padding: 20,
    borderRadius: 20,
    marginTop: 8,
  },
  label: {
    fontSize: 16,
    color: "#006400", // Dark Green
    fontWeight: "bold",
    marginBottom: 8,
    marginTop: 10,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0FFF4",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#2E8B57", // SeaGreen border
    height: 50,
    paddingHorizontal: 15,
    marginBottom: 15,
    elevation: 2, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    height: "100%",
  },
  icon: {
    marginLeft: 10,
  },
  forgotPasswordContainer: {
    alignSelf: "center",
    marginVertical: 15,
  },
  forgotPasswordText: {
    color: "#006400",
    fontWeight: "bold",
    fontSize: 14,
  },
  loginButton: {
    marginTop: 10,
    borderRadius: 25,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginGradient: {
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#228B22",
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  orContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#2E8B57",
  },
  orText: {
    marginHorizontal: 10,
    color: "#006400",
    fontWeight: "bold",
    fontSize: 16,
    fontStyle: "italic",
  },
  signupContainer: {
    alignItems: "center",
    marginTop: 10,
  },
  signupText: {
    color: "#006400",
    fontWeight: "bold",
    fontSize: 16,
  },
  signupUnderline: {
    height: 1,
    backgroundColor: "#006400",
    width: "60%",
    marginTop: 2,
  },
});
