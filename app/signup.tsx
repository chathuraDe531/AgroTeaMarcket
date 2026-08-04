import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function SignupScreen() {
    const router = useRouter();
    const { signUp } = useAuth();
    const colorScheme = useColorScheme() ?? 'light';
    const currentColors = Colors[colorScheme];
    const isDark = colorScheme === 'dark';
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        mobile: '',
        email: '',
        username: '',
        location: '',
        password: '',
        confirmPassword: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showLocationModal, setShowLocationModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const locations = ['Palawatta', 'Meegahathenna', 'Yattapata'];

    const firstNameRef = useRef<TextInput>(null);
    const lastNameRef = useRef<TextInput>(null);
    const mobileRef = useRef<TextInput>(null);
    const emailRef = useRef<TextInput>(null);
    const usernameRef = useRef<TextInput>(null);
    const passwordRef = useRef<TextInput>(null);
    const confirmPasswordRef = useRef<TextInput>(null);

    const handleChange = (key: string, value: string) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const handleSignUp = async () => {
        // Basic validation
        if (!formData.firstName || !formData.lastName || !formData.mobile || !formData.email || !formData.username || !formData.location || !formData.password || !formData.confirmPassword) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            Alert.alert('Error', 'Please enter a valid email address');
            return;
        }

        // Password complexity validation
        const hasUpperCase = /[A-Z]/.test(formData.password);
        const hasLowerCase = /[a-z]/.test(formData.password);
        const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(formData.password);

        if (!hasUpperCase || !hasLowerCase || !hasSymbol || formData.password.length < 8) {
            Alert.alert(
                'Weak Password',
                'Password must contain at least 8 characters with one uppercase letter, one lowercase letter, and one symbol.'
            );
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        // Supabase Integration
        setIsLoading(true);
        try {
            const { error } = await signUp(formData.email, formData.password, {
                first_name: formData.firstName,
                last_name: formData.lastName,
                username: formData.username,
                location: formData.location,
                mobile: formData.mobile,
            });

            if (error) {
                Alert.alert('Registration Failed', error.message || 'Unknown error');
            } else {
                Alert.alert(
                    'Success',
                    'Account created successfully! Please check your email to verify your account.',
                    [{ text: 'OK', onPress: () => router.replace('/login') }]
                );
            }
        } catch (e: any) {
            Alert.alert('Error', e.message || 'Failed to create account');
        } finally {
            setIsLoading(false);
        }
    };

    const renderLocationModal = () => (
        <Modal
            animationType="fade"
            transparent={true}
            visible={showLocationModal}
            onRequestClose={() => setShowLocationModal(false)}
        >
            <Pressable style={styles.modalOverlay} onPress={() => setShowLocationModal(false)}>
                <View style={[styles.modalContent, { backgroundColor: currentColors.background }]}>
                    <Text style={[styles.modalTitle, { color: isDark ? '#A5D6A7' : '#1B5E20' }]}>Select Location</Text>
                    <FlatList
                        data={locations}
                        keyExtractor={(item) => item}
                        renderItem={({ item }) => (
                            <Pressable
                                style={styles.modalItem}
                                onPress={() => {
                                    handleChange('location', item);
                                    setShowLocationModal(false);
                                }}
                            >
                                <Text style={[
                                    styles.modalItemText,
                                    { color: currentColors.text },
                                    formData.location === item && styles.modalItemTextSelected
                                ]}>{item}</Text>
                                {formData.location === item && (
                                    <Ionicons name="checkmark-circle" size={20} color="#00C853" />
                                )}
                            </Pressable>
                        )}
                        ItemSeparatorComponent={() => <View style={[styles.modalSeparator, { backgroundColor: isDark ? '#333' : '#E0E0E0' }]} />}
                    />
                </View>
            </Pressable>
        </Modal>
    );

    return (
        <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#DCEDC8' }]}>
            <StatusBar style={isDark ? "light" : "dark"} />
            <LinearGradient
                colors={isDark ? ['#121212', '#1B3C23', '#081108'] : ['#F1F8E9', '#DCEDC8', '#C5E1A5']}
                style={styles.background}
            />

            <Pressable style={styles.backButton} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={24} color="#1B5E20" />
            </Pressable>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <View style={[styles.card, { backgroundColor: isDark ? 'rgba(0,0,0,0.4)' : 'rgba(255, 255, 255, 0.4)' }]}>

                        {/* First Name */}
                        <View style={styles.inputContainer}>
                            <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#1B5E20' }]}>First Name</Text>
                            <Pressable
                                style={[styles.inputWrapper, { backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF', borderColor: isDark ? '#333' : '#C8E6C9' }]}
                                onPress={() => firstNameRef.current?.focus()}
                            >
                                <TextInput
                                    ref={firstNameRef}
                                    style={[styles.input, { color: currentColors.text }]}
                                    value={formData.firstName}
                                    onChangeText={(text) => handleChange('firstName', text)}
                                    placeholder=""
                                    placeholderTextColor={isDark ? '#666' : '#999'}
                                />
                                <FontAwesome name="user" size={20} color={currentColors.tint} style={styles.icon} />
                            </Pressable>
                        </View>

                        {/* Last Name */}
                        <View style={styles.inputContainer}>
                            <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#1B5E20' }]}>Last Name</Text>
                            <Pressable
                                style={[styles.inputWrapper, { backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF', borderColor: isDark ? '#333' : '#C8E6C9' }]}
                                onPress={() => lastNameRef.current?.focus()}
                            >
                                <TextInput
                                    ref={lastNameRef}
                                    style={[styles.input, { color: currentColors.text }]}
                                    value={formData.lastName}
                                    onChangeText={(text) => handleChange('lastName', text)}
                                    placeholder=""
                                    placeholderTextColor={isDark ? '#666' : '#999'}
                                />
                                <FontAwesome name="user" size={20} color={currentColors.tint} style={styles.icon} />
                            </Pressable>
                        </View>

                        {/* Mobile Number */}
                        <View style={styles.inputContainer}>
                            <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#1B5E20' }]}>Mobile Number</Text>
                            <Pressable
                                style={[styles.inputWrapper, { backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF', borderColor: isDark ? '#333' : '#C8E6C9' }]}
                                onPress={() => mobileRef.current?.focus()}
                            >
                                <TextInput
                                    ref={mobileRef}
                                    style={[styles.input, { color: currentColors.text }]}
                                    value={formData.mobile}
                                    onChangeText={(text) => handleChange('mobile', text)}
                                    keyboardType="phone-pad"
                                    placeholder=""
                                    placeholderTextColor={isDark ? '#666' : '#999'}
                                />
                                <FontAwesome name="phone" size={20} color={currentColors.tint} style={styles.icon} />
                            </Pressable>
                        </View>

                        {/* E-Mail */}
                        <View style={styles.inputContainer}>
                            <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#1B5E20' }]}>E-Mail</Text>
                            <Pressable
                                style={[styles.inputWrapper, { backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF', borderColor: isDark ? '#333' : '#C8E6C9' }]}
                                onPress={() => emailRef.current?.focus()}
                            >
                                <TextInput
                                    ref={emailRef}
                                    style={[styles.input, { color: currentColors.text }]}
                                    value={formData.email}
                                    onChangeText={(text) => handleChange('email', text)}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    placeholder=""
                                    placeholderTextColor={isDark ? '#666' : '#999'}
                                />
                                <Ionicons name="mail" size={20} color={currentColors.tint} style={styles.icon} />
                            </Pressable>
                        </View>

                        {/* User name */}
                        <View style={styles.inputContainer}>
                            <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#1B5E20' }]}>User name</Text>
                            <Pressable
                                style={[styles.inputWrapper, { backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF', borderColor: isDark ? '#333' : '#C8E6C9' }]}
                                onPress={() => usernameRef.current?.focus()}
                            >
                                <TextInput
                                    ref={usernameRef}
                                    style={[styles.input, { color: currentColors.text }]}
                                    value={formData.username}
                                    onChangeText={(text) => handleChange('username', text)}
                                    placeholder=""
                                    placeholderTextColor={isDark ? '#666' : '#999'}
                                />
                                <FontAwesome name="user" size={20} color={currentColors.tint} style={styles.icon} />
                            </Pressable>
                        </View>

                        {/* Location */}
                        <View style={styles.inputContainer}>
                            <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#1B5E20' }]}>Location</Text>
                            <Pressable
                                style={[styles.inputWrapper, { backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF', borderColor: isDark ? '#333' : '#C8E6C9' }]}
                                onPress={() => setShowLocationModal(true)}
                            >
                                <Text style={[
                                    styles.inputText,
                                    { color: currentColors.text },
                                    !formData.location && styles.placeholderText
                                ]}>
                                    {formData.location || "Select your location"}
                                </Text>
                                <Ionicons name="location" size={20} color={currentColors.tint} style={styles.icon} />
                            </Pressable>
                        </View>

                        {/* Password */}
                        <View style={styles.inputContainer}>
                            <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#1B5E20' }]}>Enter Password</Text>
                            <Pressable
                                style={[styles.inputWrapper, { backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF', borderColor: isDark ? '#333' : '#C8E6C9' }]}
                                onPress={() => passwordRef.current?.focus()}
                            >
                                <TextInput
                                    ref={passwordRef}
                                    style={[styles.input, { color: currentColors.text }]}
                                    value={formData.password}
                                    onChangeText={(text) => handleChange('password', text)}
                                    secureTextEntry={!showPassword}
                                    placeholder=""
                                    placeholderTextColor={isDark ? '#666' : '#999'}
                                />
                                <Pressable onPress={() => setShowPassword(!showPassword)}>
                                    <Ionicons name={showPassword ? "eye" : "eye-off"} size={20} color={currentColors.tint} style={styles.icon} />
                                </Pressable>
                            </Pressable>
                            {formData.password.length > 0 && (
                                <Text style={{
                                    color: (/[A-Z]/.test(formData.password) && /[a-z]/.test(formData.password) && /[!@#$%^&*(),.?":{}|<>]/.test(formData.password) && formData.password.length >= 8) ? 'green' : 'red',
                                    fontSize: 12,
                                    marginTop: 5,
                                    marginLeft: 5
                                }}>
                                    {(/[A-Z]/.test(formData.password) && /[a-z]/.test(formData.password) && /[!@#$%^&*(),.?":{}|<>]/.test(formData.password) && formData.password.length >= 8)
                                        ? "Strong Password"
                                        : "Weak Password: Need Uppercase, Lowercase, Symbol & 8 chars"}
                                </Text>
                            )}
                        </View>

                        {/* Re Enter Password */}
                        <View style={styles.inputContainer}>
                            <Text style={[styles.label, { color: isDark ? '#A5D6A7' : '#1B5E20' }]}>Re Enter Password</Text>
                            <Pressable
                                style={[styles.inputWrapper, { backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF', borderColor: isDark ? '#333' : '#C8E6C9' }]}
                                onPress={() => confirmPasswordRef.current?.focus()}
                            >
                                <TextInput
                                    ref={confirmPasswordRef}
                                    style={[styles.input, { color: currentColors.text }]}
                                    value={formData.confirmPassword}
                                    onChangeText={(text) => handleChange('confirmPassword', text)}
                                    secureTextEntry={!showConfirmPassword}
                                    placeholder=""
                                    placeholderTextColor={isDark ? '#666' : '#999'}
                                />
                                <Pressable onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                                    <Ionicons name={showConfirmPassword ? "eye" : "eye-off"} size={20} color={currentColors.tint} style={styles.icon} />
                                </Pressable>
                            </Pressable>
                        </View>

                        {/* Sign Up Button */}
                        <Pressable
                            style={({ pressed }) => [
                                styles.signupButton,
                                (pressed || isLoading) && styles.signupButtonPressed
                            ]}
                            onPress={handleSignUp}
                            disabled={isLoading}
                        >
                            <LinearGradient
                                colors={['#A5D6A7', '#66BB6A', '#43A047']}
                                style={styles.signupButtonGradient}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color="#FFFFFF" />
                                ) : (
                                    <Text style={styles.signupButtonText}>Sign Up</Text>
                                )}
                            </LinearGradient>
                        </Pressable>

                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
            {renderLocationModal()}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#DCEDC8',
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        zIndex: 10,
        backgroundColor: 'rgba(255,255,255,0.6)',
        padding: 8,
        borderRadius: 20,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        paddingTop: 60,
    },
    card: {
        width: '100%',
        maxWidth: 350,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 30,
        paddingVertical: 30,
        paddingHorizontal: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    inputContainer: {
        marginBottom: 15,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1B5E20',
        marginBottom: 5,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        height: 45,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: '#C8E6C9',
        borderRadius: 22.5,
    },
    input: {
        flex: 1,
        height: '100%',
        fontSize: 16,
        color: '#333',
    },
    icon: {
        marginLeft: 10,
    },
    signupButton: {
        borderRadius: 25,
        overflow: 'hidden',
        marginTop: 20,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    signupButtonPressed: {
        transform: [{ scale: 0.98 }],
        opacity: 0.9,
    },
    signupButtonGradient: {
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    signupButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '80%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1B5E20',
        marginBottom: 15,
        textAlign: 'center',
    },
    modalItem: {
        paddingVertical: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    modalItemText: {
        fontSize: 16,
        color: '#333',
    },
    modalItemTextSelected: {
        color: '#00C853',
        fontWeight: 'bold',
    },
    modalSeparator: {
        height: 1,
        backgroundColor: '#E0E0E0',
    },
    inputText: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    placeholderText: {
        color: '#999',
    },
});
