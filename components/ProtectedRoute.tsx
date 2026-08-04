import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute Component
 * 
 * A wrapper component that protects routes from unauthorized access.
 * If the user is not authenticated, they will be redirected to the login screen.
 * 
 * Example usage:
 * 
 * import { ProtectedRoute } from '../components/ProtectedRoute';
 * 
 * export default function DashboardScreen() {
 *   return (
 *     <ProtectedRoute>
 *       <View>
 *         <Text>This content is only visible to logged-in users</Text>
 *       </View>
 *     </ProtectedRoute>
 *   );
 * }
 */

interface ProtectedRouteProps {
    children: React.ReactNode;
    redirectTo?: string;
}

export function ProtectedRoute({ children, redirectTo = '/login' }: ProtectedRouteProps) {
    const { isAuthenticated, loading } = useAuth();

    useEffect(() => {
        if (!loading && !isAuthenticated) {
            // Redirect to login if not authenticated
            router.replace(redirectTo as any);
        }
    }, [isAuthenticated, loading, redirectTo]);

    // Show loading spinner while checking authentication
    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#00C853" />
            </View>
        );
    }

    // Don't render children if not authenticated
    if (!isAuthenticated) {
        return null;
    }

    // Render children if authenticated
    return <>{children}</>;
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F0FFF4',
    },
});
