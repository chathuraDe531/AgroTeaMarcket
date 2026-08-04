import { Colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function ForgotPasswordScreen() {
    const { sendResetOtp, verifyResetOtp, updatePassword } = useAuth();
    const colorScheme = useColorScheme() ?? 'light';
    const currentColors = Colors[colorScheme];
    const isDark = colorScheme === 'dark';

    const [step, setStep] = useState(1); // 1: Phone, 2: OTP, 3: New Password
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const phoneInputRef = useRef<TextInput>(null);
    const otpInputRef = useRef<TextInput>(null);
    const passwordInputRef = useRef<TextInput>(null);
    const confirmPasswordInputRef = useRef<TextInput>(null);

    const handleSendOtp = async () => {
        if (!phone) {
            Alert.alert('Error', 'Please enter your phone number');
            return;
        }

        setIsLoading(true);
        try {
            // In a real app with Supabase, you'd use the full phone number with country code
            // e.g. +94771234567. We'll assume the user enters it correctly or add prefix.
            const formattedPhone = phone.startsWith('+') ? phone : `+94${phone.startsWith('0') ? phone.substring(1) : phone}`;

            const { error } = await sendResetOtp(formattedPhone);
            if (error) throw error;

            Alert.alert('Success', 'OTP sent to your mobile number');
            setStep(2);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to send OTP');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        if (!otp) {
            Alert.alert('Error', 'Please enter the OTP');
            return;
        }

        setIsLoading(true);
        try {
            const formattedPhone = phone.startsWith('+') ? phone : `+94${phone.startsWith('0') ? phone.substring(1) : phone}`;
            const { error } = await verifyResetOtp(formattedPhone, otp);
            if (error) throw error;

            setStep(3);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Invalid OTP');
        } finally {
            setIsLoading(false);
        }
    };

    const handleResetPassword = async () => {
        if (!password || !confirmPassword) {
            Alert.alert('Error', 'Please fill in both password fields');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);
        try {
            const { error } = await updatePassword(password);
            if (error) throw error;

            Alert.alert('Success', 'Password reset successfully', [
                { text: 'Login', onPress: () => router.replace('/login') }
            ]);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to update password');
        } finally {
            setIsLoading(false);
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <View style={styles.card}>
                        <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#006400' }]}>Mobile Number</Text>
                        <Pressable
                            style={[styles.inputContainer, { backgroundColor: isDark ? '#1E1E1E' : '#F0FFF4', borderColor: isDark ? '#333' : '#2E8B57' }]}
                            onPress={() => phoneInputRef.current?.focus()}
                        >
                            <TextInput
                                ref={phoneInputRef}
                                style={[styles.input, { color: currentColors.text }]}
                                placeholder="Enter mobile number"
                                placeholderTextColor={isDark ? '#666' : '#AAA'}
                                value={phone}
                                onChangeText={setPhone}
                                keyboardType="phone-pad"
                            />
                            <FontAwesome name="phone" size={20} color={currentColors.tint} style={styles.icon} />
                        </Pressable>
                        <TouchableOpacity style={styles.actionButton} onPress={handleSendOtp} disabled={isLoading}>
                            <LinearGradient colors={['#98D8A1', '#7AC285']} style={styles.actionGradient}>
                                {isLoading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.actionButtonText}>Send OTP</Text>}
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                );
            case 2:
                return (
                    <View style={styles.card}>
                        <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#006400' }]}>Verify OTP</Text>
                        <Text style={[styles.subtitle, { color: isDark ? '#AAA' : '#666' }]}>Enter the code sent to {phone}</Text>
                        <Pressable
                            style={[styles.inputContainer, { backgroundColor: isDark ? '#1E1E1E' : '#F0FFF4', borderColor: isDark ? '#333' : '#2E8B57' }]}
                            onPress={() => otpInputRef.current?.focus()}
                        >
                            <TextInput
                                ref={otpInputRef}
                                style={[styles.input, { color: currentColors.text }]}
                                placeholder="Enter 6-digit OTP"
                                placeholderTextColor={isDark ? '#666' : '#AAA'}
                                value={otp}
                                onChangeText={setOtp}
                                keyboardType="number-pad"
                                maxLength={6}
                            />
                            <Ionicons name="shield-checkmark" size={20} color={currentColors.tint} style={styles.icon} />
                        </Pressable>
                        <TouchableOpacity style={styles.actionButton} onPress={handleVerifyOtp} disabled={isLoading}>
                            <LinearGradient colors={['#98D8A1', '#7AC285']} style={styles.actionGradient}>
                                {isLoading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.actionButtonText}>Verify OTP</Text>}
                            </LinearGradient>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setStep(1)} style={styles.backToStepOne}>
                            <Text style={[styles.backToStepOneText, { color: currentColors.tint }]}>Change Phone Number</Text>
                        </TouchableOpacity>
                    </View>
                );
            case 3:
                return (
                    <View style={styles.card}>
                        <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#006400' }]}>New Password</Text>
                        <Pressable
                            style={[styles.inputContainer, { backgroundColor: isDark ? '#1E1E1E' : '#F0FFF4', borderColor: isDark ? '#333' : '#2E8B57' }]}
                            onPress={() => passwordInputRef.current?.focus()}
                        >
                            <TextInput
                                ref={passwordInputRef}
                                style={[styles.input, { color: currentColors.text }]}
                                placeholder="Enter new password"
                                placeholderTextColor={isDark ? '#666' : '#AAA'}
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />
                            <Ionicons name="key" size={20} color={currentColors.tint} style={styles.icon} />
                        </Pressable>

                        <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#006400' }]}>Confirm Password</Text>
                        <Pressable
                            style={[styles.inputContainer, { backgroundColor: isDark ? '#1E1E1E' : '#F0FFF4', borderColor: isDark ? '#333' : '#2E8B57' }]}
                            onPress={() => confirmPasswordInputRef.current?.focus()}
                        >
                            <TextInput
                                ref={confirmPasswordInputRef}
                                style={[styles.input, { color: currentColors.text }]}
                                placeholder="Re-enter new password"
                                placeholderTextColor={isDark ? '#666' : '#AAA'}
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry
                            />
                            <Ionicons name="key" size={20} color={currentColors.tint} style={styles.icon} />
                        </Pressable>

                        <TouchableOpacity style={styles.actionButton} onPress={handleResetPassword} disabled={isLoading}>
                            <LinearGradient colors={['#98D8A1', '#7AC285']} style={styles.actionGradient}>
                                {isLoading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.actionButtonText}>Reset Password</Text>}
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                );
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#F0FFF4' }]}>
            <StatusBar style={isDark ? "light" : "dark"} />
            <LinearGradient
                colors={isDark ? ['#121212', '#1B3C23', '#081108'] : ['#F0FFF4', '#C6F6D5', '#9AE6B4']}
                style={styles.background}
            >
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={currentColors.tint} />
                    </TouchableOpacity>
                    <Text style={[styles.headerTitle, { color: currentColors.text }]}>Reset Password</Text>
                    <View style={{ width: 40 }} />
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
                >
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
                        <View style={styles.logoContainer}>
                            <View style={[styles.logoCircle, { backgroundColor: isDark ? '#1B3C23' : '#FFF' }]}>
                                <Ionicons name="lock-open" size={40} color={currentColors.tint} />
                            </View>
                            <Text style={[styles.logoText, { color: isDark ? '#A5D6A7' : '#006400' }]}>Agro Tea Market</Text>
                        </View>

                        {renderStep()}
                    </ScrollView>
                </KeyboardAvoidingView>
            </LinearGradient>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        paddingTop: Platform.OS === 'ios' ? 10 : 40,
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    scrollContent: {
        flexGrow: 1,
        padding: 20,
        justifyContent: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    logoCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        marginBottom: 15,
    },
    logoText: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    card: {
        padding: 20,
        borderRadius: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
        marginTop: 10,
    },
    subtitle: {
        fontSize: 14,
        marginBottom: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 15,
        borderWidth: 1,
        height: 50,
        paddingHorizontal: 15,
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    input: {
        flex: 1,
        fontSize: 16,
        height: '100%',
    },
    icon: {
        marginLeft: 10,
    },
    actionButton: {
        marginTop: 20,
        borderRadius: 25,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    actionGradient: {
        paddingVertical: 12,
        borderRadius: 25,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#228B22',
    },
    actionButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    backToStepOne: {
        alignSelf: 'center',
        marginTop: 20,
    },
    backToStepOneText: {
        fontWeight: 'bold',
        fontSize: 14,
        textDecorationLine: 'underline',
    }
});
