   import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, View } from "react-native";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { ThemeProvider as AppThemeProvider } from "../context/ThemeContext";

export const unstable_settings = {
  initialRouteName: "index",
};

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { loading } = useAuth();

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colorScheme === "dark" ? "#121212" : "#8BC38F",
        }}
      >
        <ActivityIndicator
          size="large"
          color={colorScheme === "dark" ? "#A5D6A7" : "#1E5128"}
        />
      </View>
    );
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="forgot-password" />
        <Stack.Screen name="chaya" options={{ presentation: "modal" }} />
        <Stack.Screen name="sell" options={{ presentation: "modal" }} />
        <Stack.Screen name="earn" options={{ presentation: "modal" }} />
        <Stack.Screen name="payments" options={{ presentation: "modal" }} />
        <Stack.Screen name="status" options={{ presentation: "modal" }} />
        <Stack.Screen
          name="month-details"
          options={{ presentation: "modal" }}
        />
        <Stack.Screen name="agents" options={{ presentation: "modal" }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AppThemeProvider>
      <AuthProvider>
        <RootLayoutNav />
      </AuthProvider>
    </AppThemeProvider>
  );
}
