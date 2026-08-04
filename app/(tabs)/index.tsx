import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/AuthContext";
// import { getDashboardData } from '../../services/api';

const { width } = Dimensions.get("window");

const GRID_ITEMS = [
  { id: 1, label: "Sell", icon: "cart-outline", type: "ion" },
  { id: 2, label: "Earn", icon: "cash-outline", type: "ion" },
  { id: 3, label: "Status", icon: "stats-chart-outline", type: "ion" },
  { id: 4, label: "Payment", icon: "card-outline", type: "ion" },
  { id: 5, label: "Agent", icon: "people-outline", type: "ion" },
  { id: 6, label: "Chaya", icon: "leaf-outline", type: "ion" },
];

const MONTHS = [
  { id: 1, name: "Jan" },
  { id: 2, name: "Feb" },
  { id: 3, name: "Mar" },
  { id: 4, name: "Apr" },
  { id: 5, name: "May" },
  { id: 6, name: "Jun" },
  { id: 7, name: "Jul" },
  { id: 8, name: "Aug" },
  { id: 9, name: "Sep" },
  { id: 10, name: "Oct" },
  { id: 11, name: "Nov" },
  { id: 12, name: "Dec" },
];

export default function Dashboard() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const colorScheme = useColorScheme() ?? "light";
  const currentColors = Colors[colorScheme];

  // Get user info from metadata or use fallback
  const firstName = user?.user_metadata?.first_name || "User";
  const lastName = user?.user_metadata?.last_name || "";
  const fullName = `${firstName} ${lastName}`.trim();
  const username = user?.user_metadata?.username || "agro_member";
  const mobileNumber =
    user?.user_metadata?.mobile || user?.phone || "No Number";

  const [greeting, setGreeting] = useState("Good Morning");
  const [currentDate, setCurrentDate] = useState("");
  const [activeMonth, setActiveMonth] = useState(new Date().getMonth() + 1);

  const handleGridPress = (item: any) => {
    if (item.label === "Chaya") {
      router.push("/chaya");
    } else if (item.label === "Sell") {
      router.push("/sell");
    } else if (item.label === "Earn") {
      router.push("/earn");
    } else if (item.label === "Status") {
      router.push("/status");
    } else if (item.label === "Payment") {
      router.push("/payments");
    } else if (item.label === "Agent") {
      router.push("/agents");
    }
    // Handle other grid items here if needed
  };

  const [dashboardData, setDashboardData] = useState({
    summary: {
      totalTeaWeight: "0.00",
      totalEarnings: "0.00",
      totalDeductions: "0.00",
      netEarnings: "0.00",
    },
    transactions: [],
  });

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");

    const date = new Date();
    setCurrentDate(date.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    fetchData();
  }, [activeMonth]);

  const fetchData = async () => {
    // Using mock data as backend is removed
    const mockData = {
      success: true,
      summary: {
        totalTeaWeight: "125.50",
        totalEarnings: "45000.00",
        totalDeductions: "5000.00",
        netEarnings: "40000.00",
      },
      transactions: [],
    };
    setDashboardData(mockData);
  };

  const handleProfilePress = () => {
    router.push("/(tabs)/account");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: currentColors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.profileImageContainer}
            onPress={handleProfilePress}
          >
            <LinearGradient
              colors={["#FF8A80", "#FF5252"]}
              style={styles.profilePlaceholder}
            >
              <Ionicons name="person" size={30} color="#FFF" />
            </LinearGradient>
          </TouchableOpacity>
          <View style={styles.userInfo}>
            <Text
              style={[
                styles.greeting,
                { color: colorScheme === "dark" ? "#AAA" : "#555" },
              ]}
            >
              {greeting},
            </Text>
            <Text style={[styles.userName, { color: currentColors.text }]}>
              {fullName}
            </Text>
            <Text style={styles.userUsername}>@{username}</Text>
          </View>
        </View>

        <View style={styles.cardContainer}>
          <LinearGradient
            colors={
              colorScheme === "dark"
                ? ["#1B3C23", "#112211", "#081108"]
                : ["#E8F5E9", "#C8E6C9", "#A5D6A7"]
            }
            style={styles.balanceCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View
              style={[
                styles.whitePill,
                { backgroundColor: colorScheme === "dark" ? "#222" : "#FFF" },
              ]}
            >
              <Text style={[styles.kgText, { color: currentColors.text }]}>
                {dashboardData.summary.totalTeaWeight} Kg
              </Text>
              <Text
                style={[
                  styles.dateText,
                  { color: colorScheme === "dark" ? "#888" : "#666" },
                ]}
              >
                {currentDate}
              </Text>
            </View>
            <Text style={[styles.balanceLabel, { color: currentColors.text }]}>
              Now Available balance
            </Text>
            <View style={styles.accountRow}>
              <Text
                style={[styles.accountNumber, { color: currentColors.text }]}
              >
                {mobileNumber}
              </Text>
              <Text style={[styles.accountType, { color: currentColors.text }]}>
                Primary Account
              </Text>
            </View>
          </LinearGradient>
        </View>

        <View style={styles.monthSection}>
          <Text style={[styles.sectionHeader, { color: currentColors.text }]}>
            Select Month
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.monthContainer}
          >
            {MONTHS.map((month) => (
              <TouchableOpacity
                key={month.id}
                style={[
                  styles.monthCircle,
                  {
                    backgroundColor: currentColors.background,
                    borderColor: colorScheme === "dark" ? "#333" : "#eee",
                  },
                  activeMonth === month.id && styles.activeMonth,
                ]}
                onPress={() => {
                  setActiveMonth(month.id);
                  router.push({
                    pathname: "/month-details",
                    params: { monthId: month.id },
                  });
                }}
              >
                <Text
                  style={[
                    styles.monthText,
                    { color: colorScheme === "dark" ? "#AAA" : "#555" },
                    activeMonth === month.id && styles.activeMonthText,
                  ]}
                >
                  {month.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View
          style={[
            styles.gridSection,
            { backgroundColor: colorScheme === "dark" ? "#0A1A0C" : "#DAF7DC" },
          ]}
        >
          <View style={styles.gridContainer}>
            {GRID_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.gridItem}
                onPress={() => handleGridPress(item)}
              >
                <View
                  style={[
                    styles.iconContainer,
                    {
                      backgroundColor:
                        colorScheme === "dark" ? "#1A2A1C" : "#FFF",
                    },
                  ]}
                >
                  <Ionicons
                    name={item.icon as any}
                    size={32}
                    color={colorScheme === "dark" ? "#A5D6A7" : "#444"}
                  />
                </View>
                <Text style={[styles.gridLabel, { color: currentColors.text }]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 10,
    marginBottom: 20,
  },
  profileImageContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  profilePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFF",
  },
  userInfo: {
    flex: 1,
    alignItems: "flex-end",
    marginRight: 10,
  },
  userUsername: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  greeting: {
    fontSize: 14,
    color: "#555",
    fontWeight: "500",
  },
  userName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  cardContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  balanceCard: {
    width: width * 0.9,
    height: 180,
    borderRadius: 25,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  whitePill: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    minWidth: 160,
  },
  kgText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333",
  },
  dateText: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
    fontWeight: "500",
  },
  balanceLabel: {
    fontSize: 15,
    color: "#333",
    fontWeight: "500",
    marginBottom: 15,
  },
  accountRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    justifyContent: "center",
    gap: 10,
  },
  accountNumber: {
    fontSize: 13,
    color: "#333",
  },
  accountType: {
    fontSize: 13,
    color: "#333",
    fontWeight: "bold",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: width * 0.9,
    alignSelf: "center",
    marginBottom: 20,
    backgroundColor: "#F5F5F5",
    padding: 15,
    borderRadius: 15,
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 5,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 20,
    marginBottom: 10,
    color: "#333",
  },
  monthSection: {
    marginBottom: 10,
  },
  monthContainer: {
    paddingHorizontal: 20,
    gap: 15,
    paddingBottom: 20,
  },
  monthCircle: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#eee",
  },
  activeMonth: {
    backgroundColor: "#4CAF50",
    borderColor: "#388E3C",
  },
  monthText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
  },
  activeMonthText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  gridSection: {
    backgroundColor: "#DAF7DC",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: 35,
    paddingHorizontal: 20,
    paddingBottom: 100,
    marginTop: -20,
    minHeight: 450,
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 20,
  },
  gridItem: {
    width: "30%",
    alignItems: "center",
    marginBottom: 25,
  },
  iconContainer: {
    width: 75,
    height: 75,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  gridLabel: {
    fontSize: 15,
    color: "#222",
    fontWeight: "600",
  },
});
