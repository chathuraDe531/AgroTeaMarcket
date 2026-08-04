import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

/**
 * UserProfile Component
 * 
 * A reusable component that displays user information and provides logout functionality.
 * Use this in your profile screen or any screen where you want to show user details.
 * 
 * Example usage:
 * import { UserProfile } from '../components/UserProfile';
 * 
 * function ProfileScreen() {
 *   return <UserProfile />;
 * }
 */
export function UserProfile() {
    const { user, signOut, loading } = useAuth();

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
            <View style={styles.container}>
                <Text>Loading...</Text>
            </View>
        );
    }

    if (!user) {
        return (
            <View style={styles.container}>
                <Text>Not logged in</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                {/* User Avatar */}
                <View style={styles.avatarContainer}>
                    <Ionicons name="person-circle" size={80} color="#00C853" />
                </View>

                {/* User Information */}
                <View style={styles.infoContainer}>
                    <Text style={styles.label}>Name</Text>
                    <Text style={styles.value}>
                        {user.user_metadata?.first_name} {user.user_metadata?.last_name}
                    </Text>

                    <Text style={styles.label}>Username</Text>
                    <Text style={styles.value}>@{user.user_metadata?.username}</Text>

                    <Text style={styles.label}>Email</Text>
                    <Text style={styles.value}>{user.email}</Text>

                    <Text style={styles.label}>Phone</Text>
                    <Text style={styles.value}>{user.user_metadata?.mobile || 'Not provided'}</Text>

                    <Text style={styles.label}>Location</Text>
                    <Text style={styles.value}>{user.user_metadata?.location}</Text>

                    <Text style={styles.label}>User ID</Text>
                    <Text style={styles.valueSmall}>{user.id}</Text>
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={20} color="#FFFFFF" />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0FFF4',
        padding: 20,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    avatarContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    infoContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 12,
        color: '#666',
        marginTop: 12,
        marginBottom: 4,
        fontWeight: '600',
    },
    value: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    valueSmall: {
        fontSize: 12,
        color: '#999',
        fontFamily: 'monospace',
    },
    logoutButton: {
        backgroundColor: '#DC3545',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 15,
        borderRadius: 10,
        gap: 8,
    },
    logoutText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
