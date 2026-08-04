import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function SellToAgent() {
    const { user, signOut } = useAuth();
    const colorScheme = useColorScheme() ?? 'light';
    const currentColors = Colors[colorScheme];
    const isDark = colorScheme === 'dark';
    const [isLoading, setIsLoading] = useState(false);
    const [locationShared, setLocationShared] = useState(false);

    // User details
    const firstName = user?.user_metadata?.first_name || "User";
    const lastName = user?.user_metadata?.last_name || "";
    const fullName = `${firstName} ${lastName}`.trim();
    const username = user?.user_metadata?.username || "N/A";
    const mobileNumber = user?.user_metadata?.mobile || user?.phone || "N/A";
    const userLocation = user?.user_metadata?.location || "N/A";

    const handleSendToAgent = () => {
        setIsLoading(true);

        // Simulate sending message to agent
        setTimeout(() => {
            setIsLoading(false);
            Alert.alert(
                "Message Sent",
                "Your request has been sent to the agent. They will contact you shortly.",
                [{ text: "OK", onPress: () => router.back() }]
            );
        }, 2000);
    };

    const toggleLocation = () => {
        setLocationShared(!locationShared);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#F7F9F7' }]}>
            <StatusBar style={isDark ? "light" : "dark"} />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: currentColors.background, borderBottomColor: isDark ? '#333' : '#EEE' }]}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={currentColors.tint} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: currentColors.text }]}>Sell Tea to Agent</Text>
                <TouchableOpacity
                    style={[styles.logoutButtonSmall, { backgroundColor: isDark ? '#331111' : '#FFEAEA' }]}
                    onPress={async () => {
                        await signOut();
                        router.replace('/login');
                    }}
                >
                    <Ionicons name="log-out-outline" size={22} color="#D32F2F" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={[styles.card, { backgroundColor: currentColors.background }]}>
                    <Text style={styles.sectionTitle}>Request Summary</Text>
                    <View style={[styles.messagePreview, { backgroundColor: isDark ? '#1B3C23' : '#F1F8E9', borderLeftColor: currentColors.tint }]}>
                        <Text style={[styles.messageText, { color: isDark ? '#A5D6A7' : '#1E5128' }]}>
                            "Today I have Tea for sale. Please contact me."
                        </Text>
                    </View>

                    <Text style={styles.sectionTitle}>Your Details</Text>

                    {/* Detail Items */}
                    <View style={[styles.detailItem, { backgroundColor: isDark ? '#1E1E1E' : '#FAFAFA' }]}>
                        <FontAwesome name="user" size={18} color={currentColors.tint} style={styles.detailIcon} />
                        <View>
                            <Text style={styles.detailLabel}>Full Name</Text>
                            <Text style={[styles.detailValue, { color: currentColors.text }]}>{fullName}</Text>
                        </View>
                    </View>

                    <View style={[styles.detailItem, { backgroundColor: isDark ? '#1E1E1E' : '#FAFAFA' }]}>
                        <FontAwesome name="at" size={18} color={currentColors.tint} style={styles.detailIcon} />
                        <View>
                            <Text style={styles.detailLabel}>Username</Text>
                            <Text style={[styles.detailValue, { color: currentColors.text }]}>@{username}</Text>
                        </View>
                    </View>

                    <View style={[styles.detailItem, { backgroundColor: isDark ? '#1E1E1E' : '#FAFAFA' }]}>
                        <FontAwesome name="phone" size={18} color={currentColors.tint} style={styles.detailIcon} />
                        <View>
                            <Text style={styles.detailLabel}>Mobile Number</Text>
                            <Text style={[styles.detailValue, { color: currentColors.text }]}>{mobileNumber}</Text>
                        </View>
                    </View>

                    <View style={[styles.detailItem, { backgroundColor: isDark ? '#1E1E1E' : '#FAFAFA' }]}>
                        <FontAwesome name="map-marker" size={18} color={currentColors.tint} style={styles.detailIcon} />
                        <View>
                            <Text style={styles.detailLabel}>Registered Location</Text>
                            <Text style={[styles.detailValue, { color: currentColors.text }]}>{userLocation}</Text>
                        </View>
                    </View>

                    {/* New Share Location Item */}
                    <TouchableOpacity
                        style={[styles.shareBtn, { borderColor: currentColors.tint }, locationShared && { backgroundColor: currentColors.tint }]}
                        onPress={toggleLocation}
                    >
                        <Ionicons
                            name={locationShared ? "location" : "location-outline"}
                            size={22}
                            color={locationShared ? "#FFF" : currentColors.tint}
                        />
                        <Text style={[styles.shareBtnText, locationShared && styles.shareBtnTextActive]}>
                            {locationShared ? "Current Location Shared" : "Share Current Location to Find Agent"}
                        </Text>
                        {locationShared && <Ionicons name="checkmark-circle" size={20} color="#FFF" />}
                    </TouchableOpacity>
                </View>

                <View style={styles.infoBox}>
                    <Ionicons name="information-circle-outline" size={20} color="#666" />
                    <Text style={styles.infoText}>
                        This information will be visible only to authorized local agents in your area.
                    </Text>
                </View>

                {/* Send Button */}
                <TouchableOpacity
                    style={styles.sendButton}
                    onPress={handleSendToAgent}
                    disabled={isLoading}
                >
                    <LinearGradient
                        colors={['#1E5128', '#4CAF50']}
                        style={styles.sendButtonGradient}
                    >
                        {isLoading ? (
                            <ActivityIndicator color="#FFF" />
                        ) : (
                            <>
                                <Text style={styles.sendButtonText}>Submit</Text>
                                <Ionicons name="checkmark-circle" size={20} color="#FFF" style={{ marginLeft: 10 }} />
                            </>
                        )}
                    </LinearGradient>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9F7',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    logoutButtonSmall: {
        padding: 5,
        backgroundColor: '#FFEAEA',
        borderRadius: 8,
    },
    scrollContent: {
        padding: 20,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#888',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 15,
        marginTop: 10,
    },
    messagePreview: {
        backgroundColor: '#F1F8E9',
        padding: 15,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#1E5128',
        marginBottom: 20,
    },
    messageText: {
        fontSize: 16,
        color: '#1E5128',
        fontStyle: 'italic',
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        backgroundColor: '#FAFAFA',
        padding: 12,
        borderRadius: 12,
    },
    detailIcon: {
        width: 40,
        textAlign: 'center',
    },
    detailLabel: {
        fontSize: 12,
        color: '#888',
    },
    detailValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    shareBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#1E5128',
        borderRadius: 12,
        padding: 15,
        marginTop: 15,
        gap: 10,
    },
    shareBtnActive: {
        backgroundColor: '#1E5128',
    },
    shareBtnText: {
        color: '#1E5128',
        fontWeight: 'bold',
        fontSize: 14,
    },
    shareBtnTextActive: {
        color: '#FFF',
    },
    infoBox: {
        flexDirection: 'row',
        padding: 15,
        alignItems: 'center',
        gap: 10,
    },
    infoText: {
        fontSize: 12,
        color: '#666',
        flex: 1,
    },
    sendButton: {
        marginTop: 20,
        borderRadius: 15,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    sendButtonGradient: {
        flexDirection: 'row',
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sendButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
