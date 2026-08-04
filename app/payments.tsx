import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import {
    Ionicons,
    MaterialCommunityIcons
} from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
    Alert,
    Dimensions,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useAuth } from "../context/AuthContext";

const { width } = Dimensions.get("window");

interface BankCard {
  id: string;
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
  bankName: string;
  isDefault: boolean;
  addedDate: string;
}

interface Transaction {
  id: string;
  amount: number;
  date: string;
  description: string;
  status: "completed" | "pending" | "failed";
  cardLast4: string;
}

const SAMPLE_TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    amount: 5000,
    date: "Jun 20, 2026",
    description: "Withdrawal",
    status: "completed",
    cardLast4: "4242",
  },
  {
    id: "2",
    amount: 3500,
    date: "Jun 18, 2026",
    description: "Withdrawal",
    status: "completed",
    cardLast4: "8765",
  },
  {
    id: "3",
    amount: 2000,
    date: "Jun 15, 2026",
    description: "Refund",
    status: "completed",
    cardLast4: "4242",
  },
  {
    id: "4",
    amount: 1500,
    date: "Jun 12, 2026",
    description: "Withdrawal",
    status: "pending",
    cardLast4: "8765",
  },
];

export default function PaymentsScreen() {
  const { signOut } = useAuth();
  const colorScheme = useColorScheme() ?? "light";
  const currentColors = Colors[colorScheme];
  const isDark = colorScheme === "dark";

  const [cards, setCards] = useState<BankCard[]>([
    {
      id: "1",
      cardNumber: "4242424242424242",
      cardholderName: "John Farmer",
      expiryDate: "12/26",
      cvv: "123",
      bankName: "State Bank of India",
      isDefault: true,
      addedDate: "Jan 15, 2026",
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: "",
    cardholderName: "",
    expiryDate: "",
    cvv: "",
    bankName: "",
  });

  const handleAddCard = () => {
    // Validate form
    if (
      !formData.cardNumber ||
      !formData.cardholderName ||
      !formData.expiryDate ||
      !formData.cvv ||
      !formData.bankName
    ) {
      Alert.alert("Validation Error", "Please fill in all fields");
      return;
    }

    // Basic card number validation (should be 16 digits)
    if (formData.cardNumber.replace(/\s/g, "").length !== 16) {
      Alert.alert("Validation Error", "Card number must be 16 digits");
      return;
    }

    // Add new card
    const newCard: BankCard = {
      id: String(cards.length + 1),
      cardNumber: formData.cardNumber,
      cardholderName: formData.cardholderName,
      expiryDate: formData.expiryDate,
      cvv: formData.cvv,
      bankName: formData.bankName,
      isDefault: false,
      addedDate: new Date().toLocaleDateString(),
    };

    setCards([...cards, newCard]);
    setFormData({
      cardNumber: "",
      cardholderName: "",
      expiryDate: "",
      cvv: "",
      bankName: "",
    });
    setModalVisible(false);

    Alert.alert("Success", "Bank card added successfully");
  };

  const handleDeleteCard = (cardId: string) => {
    if (cards.length === 1) {
      Alert.alert("Error", "You must have at least one card");
      return;
    }

    Alert.alert("Delete Card", "Are you sure you want to delete this card?", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Delete",
        onPress: () => {
          setCards(cards.filter((c) => c.id !== cardId));
          Alert.alert("Success", "Card deleted successfully");
        },
        style: "destructive",
      },
    ]);
  };

  const handleSetDefault = (cardId: string) => {
    setCards(
      cards.map((c) => ({
        ...c,
        isDefault: c.id === cardId,
      })),
    );
    Alert.alert("Success", "Default payment method updated");
  };

  const maskCardNumber = (cardNum: string) => {
    const cleaned = cardNum.replace(/\s/g, "");
    return `**** **** **** ${cleaned.slice(-4)}`;
  };

  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\s/g, "");
    const chunks = cleaned.match(/.{1,4}/g) || [];
    return chunks.join(" ");
  };

  const formatExpiryDate = (text: string) => {
    const cleaned = text.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
    }
    return cleaned;
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDark ? "#121212" : "#F7F9F7" },
      ]}
    >
      <StatusBar style={isDark ? "light" : "dark"} />

      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: currentColors.background,
            borderBottomColor: isDark ? "#333" : "#EEE",
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={currentColors.tint} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: currentColors.text }]}>
          Payments
        </Text>
        <TouchableOpacity
          style={[
            styles.logoutButtonSmall,
            { backgroundColor: isDark ? "#331111" : "#FFEAEA" },
          ]}
          onPress={async () => {
            await signOut();
            router.replace("/login");
          }}
        >
          <Ionicons name="log-out-outline" size={22} color="#D32F2F" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Wallet Summary Card */}
        <LinearGradient
          colors={["#1E5128", "#4CAF50"]}
          style={styles.walletCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={styles.walletContent}>
            <Text style={styles.walletLabel}>Total Balance</Text>
            <Text style={styles.walletAmount}>Rs. 45,000.00</Text>
          </View>
          <MaterialCommunityIcons
            name="wallet"
            size={50}
            color="#FFF"
            opacity={0.2}
            style={styles.walletIcon}
          />
        </LinearGradient>

        {/* Saved Cards Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text
              style={[styles.sectionTitle, { color: isDark ? "#AAA" : "#333" }]}
            >
              Saved Bank Cards
            </Text>
            <TouchableOpacity
              style={[styles.addBtn, { backgroundColor: currentColors.tint }]}
              onPress={() => setModalVisible(true)}
            >
              <Ionicons name="add" size={22} color="#FFF" />
            </TouchableOpacity>
          </View>

          {cards.length > 0 ? (
            cards.map((card) => (
              <View
                key={card.id}
                style={[
                  styles.cardItem,
                  {
                    backgroundColor: isDark ? "#1E1E1E" : "#FFF",
                    borderLeftColor: card.isDefault
                      ? currentColors.tint
                      : "#DDD",
                  },
                ]}
              >
                <View style={styles.cardDetails}>
                  <View style={styles.cardHeader}>
                    <View style={styles.cardIconContainer}>
                      <MaterialCommunityIcons
                        name="credit-card"
                        size={24}
                        color={currentColors.tint}
                      />
                    </View>
                    <View style={styles.cardInfo}>
                      <Text
                        style={[
                          styles.cardbank,
                          { color: isDark ? "#BBB" : "#666" },
                        ]}
                      >
                        {card.bankName}
                      </Text>
                      <Text
                        style={[
                          styles.cardNumber,
                          { color: isDark ? "#FFF" : "#000" },
                        ]}
                      >
                        {maskCardNumber(card.cardNumber)}
                      </Text>
                    </View>
                    {card.isDefault && (
                      <View
                        style={[
                          styles.defaultBadge,
                          { backgroundColor: currentColors.tint },
                        ]}
                      >
                        <Text style={styles.defaultBadgeText}>DEFAULT</Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.cardFooter}>
                    <View>
                      <Text
                        style={[
                          styles.cardLabel,
                          { color: isDark ? "#AAA" : "#999" },
                        ]}
                      >
                        Cardholder
                      </Text>
                      <Text
                        style={[
                          styles.cardValue,
                          { color: isDark ? "#DDD" : "#333" },
                        ]}
                      >
                        {card.cardholderName}
                      </Text>
                    </View>
                    <View>
                      <Text
                        style={[
                          styles.cardLabel,
                          { color: isDark ? "#AAA" : "#999" },
                        ]}
                      >
                        Expires
                      </Text>
                      <Text
                        style={[
                          styles.cardValue,
                          { color: isDark ? "#DDD" : "#333" },
                        ]}
                      >
                        {card.expiryDate}
                      </Text>
                    </View>
                  </View>

                  {/* Action Buttons */}
                  <View style={styles.cardActions}>
                    {!card.isDefault && (
                      <TouchableOpacity
                        style={[
                          styles.actionBtn,
                          { backgroundColor: isDark ? "#2D5F2E" : "#E8F5E9" },
                        ]}
                        onPress={() => handleSetDefault(card.id)}
                      >
                        <Ionicons
                          name="checkmark-circle-outline"
                          size={18}
                          color={currentColors.tint}
                        />
                        <Text
                          style={[
                            styles.actionBtnText,
                            { color: currentColors.tint },
                          ]}
                        >
                          Set Default
                        </Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      style={[
                        styles.actionBtn,
                        { backgroundColor: isDark ? "#3C1F1F" : "#FFEBEE" },
                      ]}
                      onPress={() => handleDeleteCard(card.id)}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={18}
                        color="#D32F2F"
                      />
                      <Text
                        style={[styles.actionBtnText, { color: "#D32F2F" }]}
                      >
                        Delete
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))
          ) : (
            <View
              style={[
                styles.emptyState,
                { backgroundColor: isDark ? "#1E1E1E" : "#F5F5F5" },
              ]}
            >
              <MaterialCommunityIcons
                name="credit-card-off"
                size={48}
                color={isDark ? "#666" : "#CCC"}
              />
              <Text
                style={[
                  styles.emptyStateText,
                  { color: isDark ? "#AAA" : "#999" },
                ]}
              >
                No cards added
              </Text>
              <Text
                style={[
                  styles.emptyStateSubtext,
                  { color: isDark ? "#777" : "#BBB" },
                ]}
              >
                Add a bank card to get started
              </Text>
            </View>
          )}
        </View>

        {/* Recent Transactions Section */}
        <View style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: isDark ? "#AAA" : "#333" }]}
          >
            Recent Transactions
          </Text>

          {SAMPLE_TRANSACTIONS.map((transaction) => (
            <View
              key={transaction.id}
              style={[
                styles.transactionItem,
                {
                  backgroundColor: isDark ? "#1E1E1E" : "#FFF",
                  borderBottomColor: isDark ? "#333" : "#F0F0F0",
                },
              ]}
            >
              <View style={styles.transactionLeft}>
                <View
                  style={[
                    styles.transactionIcon,
                    {
                      backgroundColor:
                        transaction.status === "completed"
                          ? isDark
                            ? "#2D5F2E"
                            : "#E8F5E9"
                          : isDark
                            ? "#3C3C1F"
                            : "#FFFDE7",
                    },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={
                      transaction.status === "completed"
                        ? "check-circle"
                        : "clock-outline"
                    }
                    size={22}
                    color={
                      transaction.status === "completed" ? "#4CAF50" : "#FBC02D"
                    }
                  />
                </View>
                <View>
                  <Text
                    style={[
                      styles.transactionDesc,
                      { color: isDark ? "#DDD" : "#333" },
                    ]}
                  >
                    {transaction.description}
                  </Text>
                  <Text
                    style={[
                      styles.transactionDate,
                      { color: isDark ? "#AAA" : "#999" },
                    ]}
                  >
                    {transaction.date}
                  </Text>
                </View>
              </View>
              <View style={styles.transactionRight}>
                <Text
                  style={[
                    styles.transactionAmount,
                    { color: isDark ? "#A5D6A7" : "#4CAF50" },
                  ]}
                >
                  +Rs. {transaction.amount.toLocaleString()}
                </Text>
                <Text
                  style={[
                    styles.transactionCard,
                    { color: isDark ? "#AAA" : "#999" },
                  ]}
                >
                  •••• {transaction.cardLast4}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Add Card Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView
          style={[
            styles.modalContainer,
            { backgroundColor: isDark ? "#121212" : "#F7F9F7" },
          ]}
        >
          <StatusBar style={isDark ? "light" : "dark"} />

          {/* Modal Header */}
          <View
            style={[
              styles.modalHeader,
              {
                backgroundColor: currentColors.background,
                borderBottomColor: isDark ? "#333" : "#EEE",
              },
            ]}
          >
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text
                style={[styles.modalHeaderBtn, { color: currentColors.tint }]}
              >
                Cancel
              </Text>
            </TouchableOpacity>
            <Text style={[styles.modalTitle, { color: currentColors.text }]}>
              Add Bank Card
            </Text>
            <TouchableOpacity onPress={handleAddCard}>
              <Text
                style={[styles.modalHeaderBtn, { color: currentColors.tint }]}
              >
                Add
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={styles.modalContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Card Preview */}
            <View style={styles.cardPreviewSection}>
              <LinearGradient
                colors={["#1E5128", "#4CAF50"]}
                style={styles.cardPreview}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <View style={styles.cardPreviewContent}>
                  <MaterialCommunityIcons
                    name="credit-card"
                    size={32}
                    color="#FFF"
                  />
                  <Text style={styles.cardPreviewNumber}>
                    {formData.cardNumber
                      ? maskCardNumber(formData.cardNumber)
                      : "**** **** **** ****"}
                  </Text>
                  <View style={styles.cardPreviewFooter}>
                    <View>
                      <Text style={styles.cardPreviewLabel}>Cardholder</Text>
                      <Text style={styles.cardPreviewValue}>
                        {formData.cardholderName || "Your Name"}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.cardPreviewLabel}>Expires</Text>
                      <Text style={styles.cardPreviewValue}>
                        {formData.expiryDate || "MM/YY"}
                      </Text>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </View>

            {/* Form Fields */}
            <View
              style={[
                styles.formGroup,
                { backgroundColor: currentColors.background },
              ]}
            >
              <Text
                style={[styles.formLabel, { color: isDark ? "#AAA" : "#333" }]}
              >
                Bank Name
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: isDark ? "#1E1E1E" : "#F5F5F5",
                    color: isDark ? "#FFF" : "#000",
                    borderColor: isDark ? "#333" : "#DDD",
                  },
                ]}
                placeholder="e.g., State Bank of India"
                placeholderTextColor={isDark ? "#666" : "#999"}
                value={formData.bankName}
                onChangeText={(text) =>
                  setFormData({ ...formData, bankName: text })
                }
              />
            </View>

            <View
              style={[
                styles.formGroup,
                { backgroundColor: currentColors.background },
              ]}
            >
              <Text
                style={[styles.formLabel, { color: isDark ? "#AAA" : "#333" }]}
              >
                Cardholder Name
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: isDark ? "#1E1E1E" : "#F5F5F5",
                    color: isDark ? "#FFF" : "#000",
                    borderColor: isDark ? "#333" : "#DDD",
                  },
                ]}
                placeholder="Full name as on card"
                placeholderTextColor={isDark ? "#666" : "#999"}
                value={formData.cardholderName}
                onChangeText={(text) =>
                  setFormData({ ...formData, cardholderName: text })
                }
              />
            </View>

            <View
              style={[
                styles.formGroup,
                { backgroundColor: currentColors.background },
              ]}
            >
              <Text
                style={[styles.formLabel, { color: isDark ? "#AAA" : "#333" }]}
              >
                Card Number
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: isDark ? "#1E1E1E" : "#F5F5F5",
                    color: isDark ? "#FFF" : "#000",
                    borderColor: isDark ? "#333" : "#DDD",
                  },
                ]}
                placeholder="1234 5678 9012 3456"
                placeholderTextColor={isDark ? "#666" : "#999"}
                keyboardType="numeric"
                maxLength={19}
                value={formData.cardNumber}
                onChangeText={(text) =>
                  setFormData({
                    ...formData,
                    cardNumber: formatCardNumber(text),
                  })
                }
              />
            </View>

            <View style={styles.rowContainer}>
              <View
                style={[
                  styles.formGroup,
                  {
                    flex: 1,
                    marginRight: 10,
                    backgroundColor: currentColors.background,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.formLabel,
                    { color: isDark ? "#AAA" : "#333" },
                  ]}
                >
                  Expiry Date
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: isDark ? "#1E1E1E" : "#F5F5F5",
                      color: isDark ? "#FFF" : "#000",
                      borderColor: isDark ? "#333" : "#DDD",
                    },
                  ]}
                  placeholder="MM/YY"
                  placeholderTextColor={isDark ? "#666" : "#999"}
                  keyboardType="numeric"
                  maxLength={5}
                  value={formData.expiryDate}
                  onChangeText={(text) =>
                    setFormData({
                      ...formData,
                      expiryDate: formatExpiryDate(text),
                    })
                  }
                />
              </View>

              <View
                style={[
                  styles.formGroup,
                  { flex: 1, backgroundColor: currentColors.background },
                ]}
              >
                <Text
                  style={[
                    styles.formLabel,
                    { color: isDark ? "#AAA" : "#333" },
                  ]}
                >
                  CVV
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: isDark ? "#1E1E1E" : "#F5F5F5",
                      color: isDark ? "#FFF" : "#000",
                      borderColor: isDark ? "#333" : "#DDD",
                    },
                  ]}
                  placeholder="123"
                  placeholderTextColor={isDark ? "#666" : "#999"}
                  keyboardType="numeric"
                  maxLength={4}
                  secureTextEntry
                  value={formData.cvv}
                  onChangeText={(text) =>
                    setFormData({ ...formData, cvv: text })
                  }
                />
              </View>
            </View>

            <View
              style={[
                styles.securityNote,
                {
                  backgroundColor: isDark ? "#1B3C23" : "#E8F5E9",
                  borderLeftColor: currentColors.tint,
                },
              ]}
            >
              <Ionicons
                name="shield-checkmark"
                size={20}
                color={currentColors.tint}
              />
              <Text
                style={[
                  styles.securityText,
                  { color: isDark ? "#A5D6A7" : "#1E5128" },
                ]}
              >
                Your card information is encrypted and secure.
              </Text>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  logoutButtonSmall: {
    padding: 8,
    borderRadius: 8,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  walletCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  walletContent: {
    flex: 1,
  },
  walletLabel: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 14,
    marginBottom: 8,
  },
  walletAmount: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "bold",
  },
  walletIcon: {
    marginLeft: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  cardItem: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderLeftWidth: 4,
  },
  cardDetails: {
    gap: 12,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#F0F0F0",
    alignItems: "center",
    justifyContent: "center",
  },
  cardInfo: {
    flex: 1,
  },
  cardbank: {
    fontSize: 12,
    marginBottom: 2,
  },
  cardNumber: {
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  defaultBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  defaultBadgeText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "700",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardLabel: {
    fontSize: 11,
    marginBottom: 2,
  },
  cardValue: {
    fontSize: 13,
    fontWeight: "600",
  },
  cardActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: "600",
  },
  emptyState: {
    borderRadius: 12,
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 12,
  },
  emptyStateSubtext: {
    fontSize: 13,
    marginTop: 4,
  },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  transactionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  transactionDesc: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
  },
  transactionRight: {
    alignItems: "flex-end",
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 2,
  },
  transactionCard: {
    fontSize: 11,
  },

  // Modal Styles
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  modalHeaderBtn: {
    fontSize: 16,
    fontWeight: "600",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  modalContent: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  cardPreviewSection: {
    marginBottom: 24,
  },
  cardPreview: {
    borderRadius: 12,
    padding: 20,
    aspectRatio: 1.6,
    justifyContent: "space-between",
  },
  cardPreviewContent: {
    flex: 1,
    justifyContent: "space-between",
  },
  cardPreviewNumber: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 2,
    marginVertical: 20,
  },
  cardPreviewFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardPreviewLabel: {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: 10,
    marginBottom: 4,
  },
  cardPreviewValue: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "600",
  },
  formGroup: {
    marginBottom: 16,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  formLabel: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
  },
  rowContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },
  securityNote: {
    borderRadius: 8,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderLeftWidth: 4,
    marginBottom: 24,
  },
  securityText: {
    flex: 1,
    fontSize: 13,
    fontWeight: "500",
  },
});
