import { Colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AccountScreen() {
    const { user, signOut, loading, updateProfileImage } = useAuth();
    const colorScheme = useColorScheme() ?? 'light';
    const currentColors = Colors[colorScheme];
    const isDark = colorScheme === 'dark';

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        await signOut();
                        router.replace('/login');
                    },
                },
            ]
        );
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <Text>Loading...</Text>
            </View>
        );
    }

    // Default values if metadata is missing
    const firstName = user?.user_metadata?.first_name || 'Agro';
    const lastName = user?.user_metadata?.last_name || 'User';
    const initials = `${firstName[0]}${lastName[0]}`.toUpperCase();
    const fullName = `${firstName} ${lastName}`;
    const username = user?.user_metadata?.username || 'agro_member';
    const mobile = user?.user_metadata?.mobile || 'Not provided';
    const location = user?.user_metadata?.location || 'Not provided';
    const email = user?.email || 'Not provided';
    const avatarUrl = user?.user_metadata?.avatar_url;

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            await updateProfileImage(result.assets[0].uri);
        }
    };

    const MenuItem = ({ icon, title, subtitle, color, onPress }: any) => (
        <TouchableOpacity style={styles.menuItem} onPress={onPress}>
            <View style={[styles.menuIconContainer, { backgroundColor: color + '20' }]}>
                <Ionicons name={icon} size={22} color={color} />
            </View>
            <View style={styles.menuTextContainer}>
                <Text style={[styles.menuTitle, { color: currentColors.text }]}>{title}</Text>
                {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
            </View>
            <Ionicons name="chevron-forward" size={20} color={isDark ? '#444' : '#CCC'} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#F8FAF8' }]}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Header Profile Section */}
                <View style={styles.headerSection}>
                    <LinearGradient
                        colors={['#1E5128', '#4CAF50']}
                        style={styles.profileGradient}
                    >
                        <View style={styles.profileImageWrapper}>
                            <TouchableOpacity onPress={pickImage} style={styles.profileImage}>
                                {avatarUrl ? (
                                    <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
                                ) : (
                                    <Text style={styles.initialsText}>{initials}</Text>
                                )}
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.editBadge} onPress={pickImage}>
                                <MaterialCommunityIcons name="pencil" size={14} color="#FFF" />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.userName}>{fullName}</Text>
                        <Text style={styles.userUsername}>@{username}</Text>

                        <View style={styles.statsRow}>
                            <View style={styles.statBox}>
                                <Text style={styles.statValue}>1.2k</Text>
                                <Text style={styles.statLabel}>Total Kg</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statBox}>
                                <Text style={styles.statValue}>15</Text>
                                <Text style={styles.statLabel}>Supplies</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statBox}>
                                <Text style={styles.statValue}>Gold</Text>
                                <Text style={styles.statLabel}>Rank</Text>
                            </View>
                        </View>
                    </LinearGradient>
                </View>

                {/* Account Details Section */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: isDark ? '#AAA' : '#333' }]}>Profile Information</Text>
                    <View style={[styles.infoCard, { backgroundColor: currentColors.background }]}>
                        <View style={styles.infoRow}>
                            <Ionicons name="mail-outline" size={20} color={isDark ? '#AAA' : '#666'} style={[styles.infoIcon, { backgroundColor: isDark ? '#333' : '#F5F5F5' }]} />
                            <View>
                                <Text style={styles.infoLabel}>Email Address</Text>
                                <Text style={[styles.infoValue, { color: currentColors.text }]}>{email}</Text>
                            </View>
                        </View>
                        <View style={[styles.divider, { backgroundColor: isDark ? '#333' : '#F0F0F0' }]} />
                        <View style={styles.infoRow}>
                            <Ionicons name="call-outline" size={20} color={isDark ? '#AAA' : '#666'} style={[styles.infoIcon, { backgroundColor: isDark ? '#333' : '#F5F5F5' }]} />
                            <View>
                                <Text style={styles.infoLabel}>Mobile Number</Text>
                                <Text style={[styles.infoValue, { color: currentColors.text }]}>{mobile}</Text>
                            </View>
                        </View>
                        <View style={[styles.divider, { backgroundColor: isDark ? '#333' : '#F0F0F0' }]} />
                        <View style={styles.infoRow}>
                            <Ionicons name="location-outline" size={20} color={isDark ? '#AAA' : '#666'} style={[styles.infoIcon, { backgroundColor: isDark ? '#333' : '#F5F5F5' }]} />
                            <View>
                                <Text style={styles.infoLabel}>Location</Text>
                                <Text style={[styles.infoValue, { color: currentColors.text }]}>{location}</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Settings Section */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: isDark ? '#AAA' : '#333' }]}>Settings & Preferences</Text>
                    <View style={[styles.menuCard, { backgroundColor: currentColors.background }]}>
                        <MenuItem
                            icon="notifications-outline"
                            title="Notifications"
                            subtitle="Manage alerts and news"
                            color="#4CAF50"
                        />
                        <View style={[styles.divider, { backgroundColor: isDark ? '#333' : '#F0F0F0' }]} />
                        <MenuItem
                            icon="shield-checkmark-outline"
                            title="Security"
                            subtitle="Password and privacy"
                            color="#2196F3"
                        />
                        <View style={[styles.divider, { backgroundColor: isDark ? '#333' : '#F0F0F0' }]} />
                        <MenuItem
                            icon="help-circle-outline"
                            title="Help Center"
                            subtitle="FAQ and Support"
                            color="#FF9800"
                        />
                    </View>
                </View>

                {/* Logout Action */}
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <LinearGradient
                        colors={['#FF5252', '#D32F2F']}
                        style={styles.logoutGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Ionicons name="log-out-outline" size={22} color="#FFF" />
                        <Text style={styles.logoutText}>Logout Account</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <Text style={styles.versionText}>Version 2.0.4 (Build 88)</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAF8',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    headerSection: {
        paddingBottom: 20,
    },
    profileGradient: {
        paddingTop: 40,
        paddingBottom: 30,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        alignItems: 'center',
    },
    profileImageWrapper: {
        position: 'relative',
        marginBottom: 15,
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderWidth: 3,
        borderColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        overflow: 'hidden',
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },
    initialsText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#FFF',
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#4CAF50',
        width: 30,
        height: 30,
        borderRadius: 15,
        borderWidth: 2,
        borderColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
    },
    userUsername: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 20,
        paddingVertical: 15,
        paddingHorizontal: 10,
        width: '100%',
        justifyContent: 'space-around',
    },
    statBox: {
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    statLabel: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
        marginTop: 2,
    },
    statDivider: {
        width: 1,
        height: '80%',
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignSelf: 'center',
    },
    section: {
        paddingHorizontal: 20,
        marginTop: 25,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#333',
        marginBottom: 12,
        marginLeft: 5,
    },
    infoCard: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
    },
    infoIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#F5F5F5',
        textAlign: 'center',
        lineHeight: 40,
        marginRight: 15,
    },
    infoLabel: {
        fontSize: 12,
        color: '#999',
    },
    infoValue: {
        fontSize: 15,
        color: '#333',
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#F0F0F0',
        marginVertical: 10,
    },
    menuCard: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
    },
    menuIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    menuTextContainer: {
        flex: 1,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    menuSubtitle: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    logoutButton: {
        marginHorizontal: 20,
        marginTop: 35,
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#FF5252',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    logoutGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        gap: 10,
    },
    logoutText: {
        color: '#FFF',
        fontSize: 17,
        fontWeight: 'bold',
    },
    versionText: {
        textAlign: 'center',
        color: '#CCC',
        fontSize: 12,
        marginTop: 30,
        marginBottom: 10,
    },
});

