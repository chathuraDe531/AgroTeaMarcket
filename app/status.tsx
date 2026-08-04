import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

// Generate realistic dummy data for the entire year
const generateDummyData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map((month, index) => {
        const collectionsCount = Math.floor(Math.random() * 8) + 8; // 8 to 15 collections per month
        const collections = [];
        let totalMonthKg = 0;

        for (let i = 0; i < collectionsCount; i++) {
            const day = Math.floor(Math.random() * 28) + 1;
            const kg = Math.random() * 15 + 5; // 5 to 20 kg per collection
            collections.push({
                date: `${month} ${day < 10 ? '0' + day : day}`,
                kg: parseFloat(kg.toFixed(2)),
                day: day
            });
        }

        // Sort collections by date and remove duplicate days for consistency
        const sortedCollections = collections
            .sort((a, b) => a.day - b.day)
            .filter((v, i, a) => a.findIndex(t => t.day === v.day) === i);

        totalMonthKg = sortedCollections.reduce((sum, item) => sum + item.kg, 0);

        return {
            id: index + 1,
            month,
            kg: parseFloat(totalMonthKg.toFixed(2)),
            collections: sortedCollections
        };
    });
};

const YEARLY_DATA = generateDummyData();

export default function StatusScreen() {
    const { signOut } = useAuth();
    const colorScheme = useColorScheme() ?? 'light';
    const currentColors = Colors[colorScheme];
    const isDark = colorScheme === 'dark';

    const [selectedMonthId, setSelectedMonthId] = useState(new Date().getMonth() + 1);

    const selectedMonth = useMemo(() =>
        YEARLY_DATA.find(d => d.id === selectedMonthId) || YEARLY_DATA[0],
        [selectedMonthId]);

    const chartData = useMemo(() => {
        return YEARLY_DATA.map(item => ({
            value: item.kg,
            label: item.month,
            dataPointText: item.kg.toString(),
            focusedDataPointColor: isDark ? '#A5D6A7' : '#1E5128',
        }));
    }, [isDark]);

    // Daily data for the selected month to show in a more detailed chart or list
    const dailyChartData = useMemo(() => {
        return selectedMonth.collections.map(item => ({
            value: item.kg,
            label: item.date.split(' ')[1], // Just the day
        }));
    }, [selectedMonth]);

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#F7F9F7' }]}>
            <StatusBar style={isDark ? "light" : "dark"} />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: currentColors.background, borderBottomColor: isDark ? '#333' : '#F0F0F0' }]}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, { backgroundColor: isDark ? '#1B3C23' : '#F0F7F0' }]}>
                    <Ionicons name="arrow-back" size={24} color={currentColors.tint} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: currentColors.text }]}>Supply Analysis</Text>
                <View style={styles.headerRight}>
                    <TouchableOpacity style={styles.notifButton}>
                        <Ionicons name="filter-outline" size={22} color={currentColors.tint} />
                    </TouchableOpacity>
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
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Yearly Trend Chart */}
                <View style={[styles.chartCard, { backgroundColor: currentColors.background }]}>
                    <View style={styles.chartHeader}>
                        <Text style={[styles.cardTitle, { color: currentColors.text }]}>Yearly Supply Trend</Text>
                        <View style={styles.legend}>
                            <View style={[styles.legendDot, { backgroundColor: currentColors.tint }]} />
                            <Text style={styles.legendText}>Kg</Text>
                        </View>
                    </View>

                    <View style={styles.chartWrapper}>
                        <LineChart
                            data={chartData}
                            height={160}
                            width={width - 80}
                            initialSpacing={20}
                            color={currentColors.tint}
                            thickness={3}
                            dataPointsColor={isDark ? '#A5D6A7' : '#4CAF50'}
                            dataPointsRadius={4}
                            focusedDataPointColor={currentColors.tint}
                            areaChart
                            startFillColor={isDark ? "rgba(165, 214, 167, 0.3)" : "rgba(76, 175, 80, 0.3)"}
                            endFillColor={isDark ? "rgba(165, 214, 167, 0.01)" : "rgba(76, 175, 80, 0.01)"}
                            noOfSections={4}
                            yAxisColor={isDark ? '#333' : '#EEE'}
                            xAxisColor={isDark ? '#333' : '#EEE'}
                            yAxisTextStyle={{ color: '#999', fontSize: 10 }}
                            xAxisLabelTextStyle={{ color: '#999', fontSize: 10 }}
                            hideRules
                            scrollToIndex={selectedMonthId - 1}
                            onPress={(item: any, index: number) => setSelectedMonthId(index + 1)}
                            pointerConfig={{
                                strokeDashArray: [5, 5],
                                pointerColor: currentColors.tint,
                                radius: 6,
                                pointerLabelComponent: (items: any) => {
                                    return (
                                        <View style={[styles.pointerLabel, { backgroundColor: currentColors.tint }]}>
                                            <Text style={styles.pointerText}>{items[0].value} Kg</Text>
                                        </View>
                                    );
                                },
                            }}
                        />
                    </View>
                </View>

                {/* Month Selector Chips */}
                <View style={styles.selectorContainer}>
                    <Text style={[styles.sectionTitle, { color: isDark ? '#AAA' : '#666' }]}>Select Month</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.monthScroll}>
                        {YEARLY_DATA.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={[
                                    styles.monthChip,
                                    selectedMonthId === item.id && styles.activeMonthChip
                                ]}
                                onPress={() => setSelectedMonthId(item.id)}
                            >
                                <Text style={[
                                    styles.monthChipText,
                                    { color: isDark ? '#AAA' : '#666' },
                                    selectedMonthId === item.id && styles.activeMonthChipText
                                ]}>
                                    {item.month}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Main Highlight Card */}
                <View style={styles.highlightCard}>
                    <LinearGradient
                        colors={['#1E5128', '#4CAF50']}
                        style={styles.gradientCard}
                    >
                        <View style={styles.highlightHeader}>
                            <View>
                                <Text style={styles.highlightLabel}>{selectedMonth.month} Performance</Text>
                                <Text style={styles.highlightValue}>{selectedMonth.kg.toFixed(2)} Kg</Text>
                            </View>
                            <View style={[styles.iconCircle, { backgroundColor: isDark ? '#A5D6A7' : '#FFF' }]}>
                                <MaterialCommunityIcons name="leaf" size={28} color={isDark ? '#1B3C23' : '#1E5128'} />
                            </View>
                        </View>
                        <View style={styles.statsRow}>
                            <View style={styles.statItem}>
                                <Text style={styles.statLabel}>Collections</Text>
                                <Text style={styles.statValue}>{selectedMonth.collections.length}</Text>
                            </View>
                            <View style={styles.divider} />
                            <View style={styles.statItem}>
                                <Text style={styles.statLabel}>Avg / Day</Text>
                                <Text style={styles.statValue}>{(selectedMonth.kg / selectedMonth.collections.length || 0).toFixed(1)} Kg</Text>
                            </View>
                        </View>
                    </LinearGradient>
                </View>

                {/* Monthly Collection Details */}
                <View style={[styles.detailsCard, { backgroundColor: currentColors.background }]}>
                    <View style={styles.cardHeader}>
                        <Text style={[styles.cardTitle, { color: currentColors.text }]}>{selectedMonth.month} Detailed Log</Text>
                        <MaterialCommunityIcons name="calendar-clock" size={20} color={isDark ? '#888' : '#666'} />
                    </View>

                    {selectedMonth.collections.map((item, index) => (
                        <View key={index} style={styles.collectionRow}>
                            <View style={[styles.dateCircle, { backgroundColor: isDark ? '#1B3C23' : '#F0F7F0' }]}>
                                <Text style={[styles.dateDay, { color: currentColors.tint }]}>{item.date.split(' ')[1]}</Text>
                                <Text style={[styles.dateMonth, { color: currentColors.tint }]}>{item.date.split(' ')[0]}</Text>
                            </View>
                            <View style={styles.kgInfo}>
                                <View style={styles.kgHeader}>
                                    <Text style={styles.kgLabel}>Tea Leaves Supplied</Text>
                                    <Text style={styles.kgValueText}>{item.kg.toFixed(2)} Kg</Text>
                                </View>
                                <View style={[styles.progressBarBg, { backgroundColor: isDark ? '#333' : '#F0F0F0' }]}>
                                    <View style={[styles.progressBarFill, { backgroundColor: currentColors.tint, width: `${Math.min((item.kg / 20) * 100, 100)}%` }]} />
                                </View>
                            </View>
                            <View style={styles.statusIcon}>
                                <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
                            </View>
                        </View>
                    ))}
                </View>

                {/* Info Guide */}
                <View style={[styles.infoBox, { borderColor: isDark ? '#1B3C23' : '#E8F5E9' }]}>
                    <LinearGradient
                        colors={isDark ? ['#1B3C23', '#112211'] : ['#F0F7F0', '#FFFFFF']}
                        style={styles.infoGradient}
                    >
                        <Ionicons name="bulb" size={20} color={currentColors.tint} />
                        <Text style={[styles.infoText, { color: isDark ? '#A5D6A7' : '#4A5D4A' }]}>
                            Pro Tip: You can tap on the yearly chart points to quickly switch between months and view detailed histories.
                        </Text>
                    </LinearGradient>
                </View>

            </ScrollView>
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
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    backButton: {
        padding: 8,
        backgroundColor: '#F0F7F0',
        borderRadius: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    notifButton: {
        padding: 8,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    logoutButtonSmall: {
        padding: 8,
        backgroundColor: '#FFEAEA',
        borderRadius: 8,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    selectorContainer: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
        marginBottom: 12,
        marginLeft: 4,
    },
    monthScroll: {
        paddingRight: 20,
    },
    monthChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#FFF',
        borderRadius: 20,
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#EEE',
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    activeMonthChip: {
        backgroundColor: '#1E5128',
        borderColor: '#1E5128',
    },
    monthChipText: {
        color: '#666',
        fontWeight: '600',
        fontSize: 13,
    },
    activeMonthChipText: {
        color: '#FFF',
    },
    highlightCard: {
        marginBottom: 20,
        borderRadius: 24,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: '#1E5128',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
    },
    gradientCard: {
        padding: 24,
    },
    highlightHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    highlightLabel: {
        color: 'rgba(255,255,255,0.85)',
        fontSize: 14,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    highlightValue: {
        color: '#FFF',
        fontSize: 34,
        fontWeight: '800',
        marginTop: 4,
    },
    iconCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(255,255,255,0.9)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 16,
        padding: 15,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statLabel: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
        fontWeight: '600',
    },
    statValue: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
        marginTop: 2,
    },
    divider: {
        width: 1,
        height: 30,
        backgroundColor: 'rgba(255,255,255,0.3)',
    },
    chartCard: {
        backgroundColor: '#FFF',
        borderRadius: 24,
        padding: 20,
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    chartHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#333',
    },
    legend: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    legendText: {
        fontSize: 12,
        color: '#888',
        fontWeight: '600',
    },
    chartWrapper: {
        alignItems: 'center',
        marginLeft: -20,
    },
    pointerLabel: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        backgroundColor: '#1E5128',
        borderRadius: 6,
        marginBottom: 8,
    },
    pointerText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    detailsCard: {
        backgroundColor: '#FFF',
        borderRadius: 24,
        padding: 20,
        marginBottom: 20,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 22,
    },
    collectionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    dateCircle: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#F0F7F0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    dateDay: {
        color: '#1E5128',
        fontSize: 16,
        fontWeight: '800',
    },
    dateMonth: {
        color: '#1E5128',
        fontSize: 10,
        fontWeight: '600',
        marginTop: -2,
    },
    kgInfo: {
        flex: 1,
        marginLeft: 15,
        marginRight: 10,
    },
    kgHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: 8,
    },
    kgLabel: {
        fontSize: 12,
        color: '#888',
        fontWeight: '500',
    },
    kgValueText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#333',
    },
    progressBarBg: {
        height: 6,
        backgroundColor: '#F0F0F0',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#1E5128',
        borderRadius: 3,
    },
    statusIcon: {
        padding: 4,
    },
    infoBox: {
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E8F5E9',
    },
    infoGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        gap: 12,
    },
    infoText: {
        fontSize: 13,
        color: '#4A5D4A',
        lineHeight: 18,
        flex: 1,
        fontWeight: '500',
    }
});
