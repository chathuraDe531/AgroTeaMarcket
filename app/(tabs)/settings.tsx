import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function SettingsScreen() {
    const { signOut } = useAuth();
    const { theme, toggleTheme, isDark } = useTheme();

    const currentColors = Colors[theme];

    const SettingItem = ({ icon, title, color = '#666', onPress, showSwitch, switchValue }: any) => (
        <TouchableOpacity style={styles.settingItem} onPress={onPress} disabled={showSwitch}>
            <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
                <Ionicons name={icon} size={22} color={color} />
            </View>
            <Text style={[styles.settingTitle, { color: currentColors.text }]}>{title}</Text>
            {showSwitch ? (
                <View style={styles.switchContainer}>
                    <Text style={[styles.switchStatus, { color: isDark ? '#A5D6A7' : '#666' }]}>
                        {isDark ? 'ON' : 'OFF'}
                    </Text>
                    <Switch
                        value={switchValue}
                        onValueChange={toggleTheme}
                        trackColor={{ false: '#767577', true: '#1E5128' }}
                        thumbColor={isDark ? '#FFF' : '#f4f3f4'}
                    />
                </View>
            ) : (
                <Ionicons name="chevron-forward" size={20} color="#CCC" />
            )}
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme === 'dark' ? '#121212' : '#F8FAF8' }]}>
            <View style={[styles.header, { backgroundColor: currentColors.background, borderBottomColor: theme === 'dark' ? '#333' : '#F0F0F0' }]}>
                <Text style={[styles.headerTitle, { color: currentColors.tint }]}>Settings</Text>
            </View>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>App Preferences</Text>
                    <View style={[styles.card, { backgroundColor: currentColors.background }]}>
                        <SettingItem icon="notifications-outline" title="Notifications" color="#4CAF50" />
                        <View style={[styles.divider, { backgroundColor: theme === 'dark' ? '#333' : '#F5F5F5' }]} />
                        <SettingItem
                            icon="moon-outline"
                            title="Dark Mode"
                            color="#5C6BC0"
                            showSwitch={true}
                            switchValue={isDark}
                        />
                        <View style={[styles.divider, { backgroundColor: theme === 'dark' ? '#333' : '#F5F5F5' }]} />
                        <SettingItem icon="language-outline" title="Language" color="#FF7043" />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Privacy & Security</Text>
                    <View style={[styles.card, { backgroundColor: currentColors.background }]}>
                        <SettingItem icon="lock-closed-outline" title="Change Password" color="#7E57C2" />
                        <View style={[styles.divider, { backgroundColor: theme === 'dark' ? '#333' : '#F5F5F5' }]} />
                        <SettingItem icon="shield-checkmark-outline" title="Privacy Policy" color="#26A69A" />
                    </View>
                </View>

                <TouchableOpacity
                    style={[styles.logoutBtn, { backgroundColor: currentColors.background, borderColor: isDark ? '#442222' : '#FFEAEA' }]}
                    onPress={async () => {
                        await signOut();
                        router.replace('/login');
                    }}
                >
                    <Ionicons name="log-out-outline" size={20} color="#D32F2F" />
                    <Text style={styles.logoutBtnText}>Logout from Device</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAF8',
    },
    header: {
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E5128',
    },
    scrollContent: {
        padding: 20,
    },
    section: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#888',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 12,
        marginLeft: 5,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    settingTitle: {
        flex: 1,
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#F5F5F5',
        marginHorizontal: 15,
    },
    switchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    switchStatus: {
        fontSize: 14,
        fontWeight: 'bold',
        marginRight: 4,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFF',
        marginTop: 10,
        paddingVertical: 15,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#FFEAEA',
        gap: 10,
    },
    logoutBtnText: {
        color: '#D32F2F',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

