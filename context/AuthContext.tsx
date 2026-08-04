
import React, { createContext, useContext, useState } from 'react';

// Create a simple context with dummy values
const AuthContext = createContext<any>({
    user: null,
    session: null,
    loading: false,
    signUp: async () => ({ error: null }),
    signIn: async () => ({ error: null }),
    signInWithPhone: async () => ({ error: null }),
    signOut: async () => { },
    sendResetOtp: async (phone: string) => ({ error: null }),
    verifyResetOtp: async (phone: string, otp: string) => ({ error: null }),
    updatePassword: async (newPassword: string) => ({ error: null }),
    updateProfileImage: async (uri: string) => ({ error: null }),
    isAuthenticated: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
    // Mock state
    const [user, setUser] = useState({
        email: 'farmer@agrotea.com',
        user_metadata: {
            first_name: 'Agro',
            last_name: 'User',
            username: 'agro_member',
            mobile: '+94 77 123 4567',
            location: 'Deniyaya',
            avatar_url: null as string | null
        }
    });

    const updateProfileImage = async (uri: string) => {
        // In a real app, upload to storage bucket here
        // For now, just update local state
        setUser(prev => ({
            ...prev,
            user_metadata: {
                ...prev.user_metadata,
                avatar_url: uri
            }
        }));
        return { error: null };
    };

    return (
        <AuthContext.Provider
            value={{
                user: user as any,
                session: { access_token: 'mock-token' } as any, // Dummy session
                loading: false,
                signUp: async () => ({ error: null }),
                signIn: async () => ({ error: null }),
                signInWithPhone: async () => ({ error: null }),
                signOut: async () => { },
                sendResetOtp: async (phone: string) => ({ error: null }),
                verifyResetOtp: async (phone: string, otp: string) => ({ error: null }),
                updatePassword: async (newPassword: string) => ({ error: null }),
                updateProfileImage,
                isAuthenticated: true, // Always return true to behave like a logged-in user
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
