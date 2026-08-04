import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';

export default function WelcomeScreen() {
    const handleGetStarted = () => {
        // Navigate to the login screen
        router.push('/login');
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            <View style={styles.contentContainer}>
                <View style={styles.circleBorder}>
                    <View style={styles.circleInner}>
                        <Image
                            source={require('../assets/images/tea-leaf.png')}
                            style={styles.image}
                            contentFit="contain"
                        />
                    </View>
                </View>

                <Text style={styles.title}>AgroTea</Text>

                <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.footer}>Powered by C LTC</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#8BC38F', // Muted Green Background
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    contentContainer: {
        alignItems: 'center',
    },
    circleBorder: {
        width: 260,
        height: 260,
        borderRadius: 130,
        backgroundColor: '#32CD32', // Bright Green Border
        alignItems: 'center',
        justifyContent: 'center',
        padding: 6, // Thickness of the border
        marginBottom: 40,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 8,
    },
    circleInner: {
        width: '100%',
        height: '100%',
        borderRadius: 130,
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: 160,
        height: 160,
    },
    title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#000',
        letterSpacing: 1,
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#1E5128', // Darker Green for good contrast
        paddingVertical: 16,
        paddingHorizontal: 60,
        borderRadius: 30,
        marginTop: 30,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    footer: {
        position: 'absolute',
        bottom: 40,
        fontSize: 14,
        color: '#2F4F2F',
        fontWeight: '500',
        opacity: 0.8,
    },
});
