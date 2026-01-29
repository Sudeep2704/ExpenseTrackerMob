import { Slot, Redirect, useSegments } from "expo-router";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { View, ActivityIndicator } from "react-native";
import "../global.css";

function AuthGate() {
  const { user } = useAuth();
  const segments = useSegments();

  // 🔄 Still loading AsyncStorage
  if (user === undefined) {
    return (
      <View
        style={{
          flex: 1,
          minHeight: "100vh",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#020617",
        }}
      >
        <ActivityIndicator color="#6366f1" />
      </View>
    );
  }

  const inTabs = segments[0] === "(tabs)";

  if (!user && inTabs) {
    return <Redirect href="/login" />;
  }

  if (user && !inTabs) {
    return <Redirect href="/(tabs)" />;
  }

  return <Slot />;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <View style={{ flex: 1, minHeight: "100vh", backgroundColor: "#020617" }}>
        <AuthGate />
      </View>
    </AuthProvider>
  );
}