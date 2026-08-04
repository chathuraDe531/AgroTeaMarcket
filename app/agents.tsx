import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
    Dimensions,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

const PLACES = [
    { id: 1, name: 'Deniyaya', region: 'Southern Province', agentCount: 12 },
    { id: 2, name: 'Neluwa', region: 'Southern Province', agentCount: 8 },
    { id: 3, name: 'Akuressa', region: 'Southern Province', agentCount: 15 },
    { id: 4, name: 'Morawaka', region: 'Southern Province', agentCount: 6 },
    { id: 5, name: 'Urubokka', region: 'Southern Province', agentCount: 9 },
    { id: 6, name: 'Hingalgoda', region: 'Southern Province', agentCount: 5 },
];

const AGENTS = [
    { id: 101, placeId: 1, name: 'Sunil Perera', phone: '+94 71 234 5678', rating: 4.8, collections: 1250, badge: 'Top Rated' },
    { id: 102, placeId: 1, name: 'Kamal Gunaratne', phone: '+94 77 987 6543', rating: 4.5, collections: 980, badge: 'Reliable' },
    { id: 103, placeId: 1, name: 'Nimal Siriwardena', phone: '+94 70 555 1122', rating: 4.2, collections: 750, badge: '' },
    { id: 201, placeId: 2, name: 'Anura Kumara', phone: '+94 71 000 1111', rating: 4.9, collections: 2100, badge: 'Elite' },
    { id: 202, placeId: 2, name: 'Dilshan Silva', phone: '+94 77 222 3333', rating: 4.3, collections: 600, badge: '' },
    { id: 301, placeId: 3, name: 'Pathum Nissanka', phone: '+94 75 444 5555', rating: 4.7, collections: 1100, badge: 'Fast Pay' },
];

export default function AgentsScreen() {
    const { signOut } = useAuth();
    const colorScheme = useColorScheme() ?? 'light';
    const currentColors = Colors[colorScheme];
    const isDark = colorScheme === 'dark';
    const [step, setStep] = useState(1); // 1: Select Place, 2: Select Agent
    const [selectedPlace, setSelectedPlace] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredPlaces = PLACES.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredAgents = AGENTS.filter(a =>
        a.placeId === selectedPlace?.id &&
        a.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handlePlaceSelect = (place: any) => {
        setSelectedPlace(place);
        setSearchQuery('');
        setStep(2);
    };

    const handleBack = () => {
        if (step === 2) {
            setStep(1);
            setSelectedPlace(null);
            setSearchQuery('');
        } else {
            router.back();
        }
    };

    const renderPlaceItem = ({ item }: { item: any }) => (
        <TouchableOpacity
            style={[styles.placeCard, { backgroundColor: currentColors.background }]}
            onPress={() => handlePlaceSelect(item)}
        >
            <View style={styles.placeInfo}>
                <View style={[styles.placeIconBg, { backgroundColor: isDark ? '#1B3C23' : '#E8F5E9' }]}>
                    <Ionicons name="location" size={24} color={currentColors.tint} />
                </View>
                <View style={styles.placeText}>
                    <Text style={[styles.placeName, { color: currentColors.text }]}>{item.name}</Text>
                    <Text style={styles.placeRegion}>{item.region}</Text>
                </View>
            </View>
            <View style={styles.agentBadge}>
                <Text style={styles.agentCountText}>{item.agentCount} Agents</Text>
                <Ionicons name="chevron-forward" size={18} color="#4CAF50" />
            </View>
        </TouchableOpacity>
    );

    const renderAgentItem = ({ item }: { item: any }) => (
        <TouchableOpacity style={[styles.agentCard, { backgroundColor: currentColors.background }]}>
            <View style={styles.agentHeader}>
                <View style={styles.agentProfile}>
                    <LinearGradient colors={isDark ? ['#1B3C23', '#112211'] : ['#F0F7F0', '#E8F5E9']} style={[styles.avatar, { borderColor: isDark ? '#333' : '#E8F5E9' }]}>
                        <Text style={[styles.avatarText, { color: currentColors.tint }]}>{item.name.charAt(0)}</Text>
                    </LinearGradient>
                    <View style={styles.agentMeta}>
                        <Text style={[styles.agentName, { color: currentColors.text }]}>{item.name}</Text>
                        <View style={styles.ratingRow}>
                            <Ionicons name="star" size={14} color="#FFD700" />
                            <Text style={[styles.ratingText, { color: currentColors.text }]}>{item.rating}</Text>
                            <Text style={styles.collectionText}>• {item.collections} Kg collected</Text>
                        </View>
                    </View>
                </View>
                {item.badge ? (
                    <View style={[styles.topBadge, { backgroundColor: isDark ? '#1B3C23' : '#E8F5E9' }]}>
                        <Text style={[styles.topBadgeText, { color: currentColors.tint }]}>{item.badge}</Text>
                    </View>
                ) : null}
            </View>

            <View style={styles.agentFooter}>
                <TouchableOpacity style={styles.contactBtn}>
                    <Ionicons name="call" size={18} color="#FFF" />
                    <Text style={styles.contactBtnText}>Call Agent</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.messageBtn, { backgroundColor: isDark ? '#1E1E1E' : '#F0F3F0', borderColor: isDark ? '#333' : '#E8F5E9' }]}>
                    <Ionicons name="chatbubble-ellipses" size={18} color={currentColors.tint} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#F7F9F7' }]}>
            <StatusBar style={isDark ? "light" : "dark"} />

            <View style={[styles.header, { backgroundColor: currentColors.background }]}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={currentColors.tint} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: currentColors.text }]}>
                    {step === 1 ? 'Select Collection Center' : `Agents in ${selectedPlace?.name}`}
                </Text>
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

            <View style={[styles.searchContainer, { backgroundColor: currentColors.background }]}>
                <View style={[styles.searchBar, { backgroundColor: isDark ? '#1E1E1E' : '#F0F3F0' }]}>
                    <Ionicons name="search" size={20} color="#999" />
                    <TextInput
                        style={[styles.searchInput, { color: currentColors.text }]}
                        placeholder={step === 1 ? "Search for a place..." : "Search for an agent..."}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        placeholderTextColor={isDark ? '#666' : '#AAA'}
                    />
                </View>
            </View>

            <View style={styles.content}>
                {step === 1 ? (
                    <FlatList
                        data={filteredPlaces}
                        renderItem={renderPlaceItem}
                        keyExtractor={item => item.id.toString()}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                        ListHeaderComponent={<Text style={[styles.listTitle, { color: isDark ? '#AAA' : '#333' }]}>Available Locations</Text>}
                    />
                ) : (
                    <FlatList
                        data={filteredAgents}
                        renderItem={renderAgentItem}
                        keyExtractor={item => item.id.toString()}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                        ListHeaderComponent={
                            <View style={styles.agentListHeader}>
                                <Text style={[styles.listTitle, { color: isDark ? '#AAA' : '#333' }]}>Recommended Agents</Text>
                                <Text style={styles.listSubtitle}>Contact an agent to arrange your collection</Text>
                            </View>
                        }
                    />
                )}
            </View>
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
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E5128',
    },
    logoutButtonSmall: {
        padding: 5,
        backgroundColor: '#FFEAEA',
        borderRadius: 8,
    },
    searchContainer: {
        padding: 20,
        backgroundColor: '#FFF',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F3F0',
        borderRadius: 15,
        paddingHorizontal: 15,
        height: 50,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
        color: '#333',
    },
    content: {
        flex: 1,
    },
    listContent: {
        padding: 20,
    },
    listTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    placeCard: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    placeInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    placeIconBg: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeText: {
        marginLeft: 15,
    },
    placeName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    placeRegion: {
        fontSize: 12,
        color: '#888',
        marginTop: 2,
    },
    agentBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    agentCountText: {
        fontSize: 12,
        color: '#4CAF50',
        fontWeight: '600',
    },
    agentListHeader: {
        marginBottom: 20,
    },
    listSubtitle: {
        fontSize: 13,
        color: '#888',
        marginTop: -10,
    },
    agentCard: {
        backgroundColor: '#FFF',
        borderRadius: 24,
        padding: 20,
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    agentHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    agentProfile: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E8F5E9',
    },
    avatarText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E5128',
    },
    agentMeta: {
        marginLeft: 15,
    },
    agentName: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#333',
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    ratingText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#333',
        marginLeft: 4,
    },
    collectionText: {
        fontSize: 12,
        color: '#888',
        marginLeft: 8,
    },
    topBadge: {
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
    },
    topBadgeText: {
        fontSize: 11,
        color: '#1E5128',
        fontWeight: 'bold',
    },
    agentFooter: {
        flexDirection: 'row',
        gap: 12,
    },
    contactBtn: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#1E5128',
        height: 48,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    contactBtnText: {
        color: '#FFF',
        fontSize: 15,
        fontWeight: 'bold',
    },
    messageBtn: {
        width: 48,
        height: 48,
        borderRadius: 15,
        backgroundColor: '#F0F3F0',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E8F5E9',
        
    }
});
