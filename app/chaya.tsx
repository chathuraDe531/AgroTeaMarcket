import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useAuth } from '../context/AuthContext';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'ai';
    timestamp: Date;
}

export default function ChayaChat() {
    const { signOut } = useAuth();
    const colorScheme = useColorScheme() ?? 'light';
    const currentColors = Colors[colorScheme];
    const isDark = colorScheme === 'dark';
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'Hello! I am Chaya, your AgroTea assistant. How can I help you today?',
            sender: 'ai',
            timestamp: new Date(),
        },
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollViewRef = useRef<ScrollView>(null);

    const sendMessage = () => {
        if (inputText.trim() === '') return;

        const newUserMessage: Message = {
            id: Date.now().toString(),
            text: inputText.trim(),
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, newUserMessage]);
        setInputText('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const responses = [
                "That's a great question about your tea crops. Based on current trends, I recommend checking the soil moisture.",
                "Your latest earning report shows a growth of 12% compared to last month. Well done!",
                "The current market rate for Grade A tea leaves is Rs. 165 per Kg.",
                "I can help you schedule your next delivery. Would you like to do that now?",
                "To improve your leaf quality, ensure proper pruning during the rainy season.",
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: randomResponse,
                sender: 'ai',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1500);
    };

    useEffect(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [messages, isTyping]);

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#F7F9F7' }]}>
            <StatusBar style={isDark ? "light" : "dark"} />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: currentColors.background, borderBottomColor: isDark ? '#333' : '#EEE' }]}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={currentColors.tint} />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <View style={styles.aiAvatar}>
                        <Ionicons name="leaf" size={20} color="#FFF" />
                    </View>
                    <View>
                        <Text style={[styles.headerTitle, { color: currentColors.text }]}>Chaya AI</Text>
                        <Text style={styles.headerSubtitle}>Always here to help</Text>
                    </View>
                </View>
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

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                <ScrollView
                    ref={scrollViewRef}
                    contentContainerStyle={styles.messageList}
                    showsVerticalScrollIndicator={false}
                    keyboardDismissMode="on-drag"
                >
                    {messages.map((message) => (
                        <View
                            key={message.id}
                            style={[
                                styles.messageWrapper,
                                message.sender === 'user' ? styles.userMessageWrapper : styles.aiMessageWrapper,
                            ]}
                        >
                            <View
                                style={[
                                    styles.messageBubble,
                                    message.sender === 'user' ? styles.userBubble : [styles.aiBubble, { backgroundColor: isDark ? '#1E1E1E' : '#FFF' }],
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.messageText,
                                        message.sender === 'user' ? styles.userMessageText : [styles.aiMessageText, { color: currentColors.text }],
                                    ]}
                                >
                                    {message.text}
                                </Text>
                            </View>
                            <Text style={styles.timestamp}>
                                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </Text>
                        </View>
                    ))}
                    {isTyping && (
                        <View style={styles.aiMessageWrapper}>
                            <View style={[styles.messageBubble, [styles.aiBubble, { backgroundColor: isDark ? '#1E1E1E' : '#FFF' }], styles.typingBubble]}>
                                <ActivityIndicator size="small" color={currentColors.tint} />
                            </View>
                        </View>
                    )}
                </ScrollView>

                {/* Input Area */}
                <View style={[styles.inputArea, { backgroundColor: currentColors.background, borderTopColor: isDark ? '#333' : '#EEE' }]}>
                    <View style={[styles.inputContainer, { backgroundColor: isDark ? '#2A2A2A' : '#F0F2F0' }]}>
                        <TextInput
                            style={[styles.input, { color: currentColors.text }]}
                            placeholder="Ask Chaya anything..."
                            placeholderTextColor={isDark ? '#888' : '#AAA'}
                            value={inputText}
                            onChangeText={setInputText}
                            multiline
                        />
                        <TouchableOpacity
                            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
                            onPress={sendMessage}
                            disabled={!inputText.trim()}
                        >
                            <LinearGradient
                                colors={['#1E5128', '#4CAF50']}
                                style={styles.sendButtonGradient}
                            >
                                <Ionicons name="send" size={18} color="#FFF" />
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9F7',
    },
    keyboardView: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    backButton: {
        padding: 5,
    },
    headerTitleContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 15,
    },
    aiAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#1E5128',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    headerSubtitle: {
        fontSize: 12,
        color: '#888',
    },
    menuButton: {
        padding: 5,
    },
    logoutButtonSmall: {
        padding: 5,
        backgroundColor: '#FFEAEA',
        borderRadius: 8,
    },
    messageList: {
        paddingHorizontal: 15,
        paddingVertical: 20,
        flexGrow: 1,
    },
    messageWrapper: {
        marginBottom: 20,
        maxWidth: '85%',
    },
    userMessageWrapper: {
        alignSelf: 'flex-end',
    },
    aiMessageWrapper: {
        alignSelf: 'flex-start',
    },
    messageBubble: {
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    userBubble: {
        backgroundColor: '#1E5128',
        borderBottomRightRadius: 4,
    },
    aiBubble: {
        backgroundColor: '#FFF',
        borderBottomLeftRadius: 4,
    },
    typingBubble: {
        paddingVertical: 8,
        width: 60,
        alignItems: 'center',
    },
    messageText: {
        fontSize: 15,
        lineHeight: 22,
    },
    userMessageText: {
        color: '#FFF',
    },
    aiMessageText: {
        color: '#333',
    },
    timestamp: {
        fontSize: 10,
        color: '#AAA',
        marginTop: 4,
        marginHorizontal: 5,
    },
    inputArea: {
        padding: 15,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderTopColor: '#EEE',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        backgroundColor: '#F0F2F0',
        borderRadius: 25,
        paddingHorizontal: 5,
        paddingVertical: 5,
    },
    input: {
        flex: 1,
        paddingHorizontal: 15,
        paddingVertical: 8,
        fontSize: 15,
        maxHeight: 100,
        color: '#333',
    },
    sendButton: {
        marginBottom: 2,
        marginRight: 2,
    },
    sendButtonDisabled: {
        opacity: 0.5,
    },
    sendButtonGradient: {
        width: 38,
        height: 38,
        borderRadius: 19,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
