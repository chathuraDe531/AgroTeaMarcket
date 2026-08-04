import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo } from 'react';
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

// Mock data generator for the selected month
const getMonthData = (monthId: number) => {
    const monthName = MONTHS[monthId - 1];
    const collectionsCount = Math.floor(Math.random() * 5) + 10; // 10-15 collections
    const collections = [];
    let totalWeight = 0;

    for (let i = 1; i <= collectionsCount; i++) {
        const weight = parseFloat((Math.random() * 15 + 10).toFixed(2));
        totalWeight += weight;
        collections.push({
            id: i,
            day: Math.floor(Math.random() * 28) + 1,
            weight: weight,
            rate: 185.50
        });
    }

    collections.sort((a, b) => a.day - b.day);

    const grossIncome = totalWeight * 185.50;
    const deductions = {
        fertilizer: Math.floor(grossIncome * 0.05),
        advanced: Math.floor(grossIncome * 0.1),
        transport: Math.floor(grossIncome * 0.02)
    };
    const totalDeductions = deductions.fertilizer + deductions.advanced + deductions.transport;
    const netIncome = grossIncome - totalDeductions;

    return {
        monthName,
        totalWeight,
        grossIncome,
        netIncome,
        deductions,
        totalDeductions,
        collections
    };
};

export default function MonthDetailsScreen() {
    const { monthId } = useLocalSearchParams();
    const id = parseInt(monthId as string) || new Date().getMonth() + 1;

    const data = useMemo(() => getMonthData(id), [id]);
    const colorScheme = useColorScheme() ?? 'light';
    const currentColors = Colors[colorScheme];
    const isDark = colorScheme === 'dark';

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#F5F7F5' }]}>
            <StatusBar style={isDark ? "light" : "dark"} />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: currentColors.background, borderBottomColor: isDark ? '#333' : '#EEE' }]}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={currentColors.tint} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: currentColors.text }]}>{data.monthName} Report</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Main Summary Card */}
                <LinearGradient
                    colors={['#1E5128', '#4CAF50']}
                    style={styles.summaryCard}
                >
                    <View style={styles.summaryTop}>
                        <View>
                            <Text style={styles.summaryLabel}>Total Net Income</Text>
                            <Text style={styles.summaryValue}>Rs. {data.netIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
                        </View>
                        <MaterialCommunityIcons name="wallet-outline" size={40} color="rgba(255,255,255,0.8)" />
                    </View>

                    <View style={styles.statsGrid}>
                        <View style={styles.statItem}>
                            <Text style={styles.statLabel}>Total Supply</Text>
                            <Text style={styles.statValue}>{data.totalWeight.toFixed(2)} Kg</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statLabel}>Avg Rate</Text>
                            <Text style={styles.statValue}>Rs. 185.50</Text>
                        </View>
                    </View>
                </LinearGradient>

                {/* Financial Breakdown */}
                <View style={[styles.sectionCard, { backgroundColor: currentColors.background }]}>
                    <Text style={[styles.sectionTitle, { color: currentColors.text }]}>Financial Breakdown</Text>

                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Gross Earnings</Text>
                        <Text style={[styles.detailValue, { color: currentColors.text }]}>Rs. {data.grossIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
                    </View>

                    <View style={[styles.divider, { backgroundColor: isDark ? '#333' : '#F0F0F0' }]} />

                    <View style={styles.detailRow}>
                        <View style={styles.labelWithIcon}>
                            <MaterialCommunityIcons name="minus-circle-outline" size={16} color="#E53935" />
                            <Text style={[styles.detailLabel, { marginLeft: 5 }]}>Fertilizer</Text>
                        </View>
                        <Text style={[styles.detailValue, { color: '#E53935' }]}>- Rs. {data.deductions.fertilizer.toLocaleString()}</Text>
                    </View>

                    <View style={styles.detailRow}>
                        <View style={styles.labelWithIcon}>
                            <MaterialCommunityIcons name="minus-circle-outline" size={16} color="#E53935" />
                            <Text style={[styles.detailLabel, { marginLeft: 5 }]}>Advanced</Text>
                        </View>
                        <Text style={[styles.detailValue, { color: '#E53935' }]}>- Rs. {data.deductions.advanced.toLocaleString()}</Text>
                    </View>

                    <View style={styles.detailRow}>
                        <View style={styles.labelWithIcon}>
                            <MaterialCommunityIcons name="minus-circle-outline" size={16} color="#E53935" />
                            <Text style={[styles.detailLabel, { marginLeft: 5 }]}>Transport</Text>
                        </View>
                        <Text style={[styles.detailValue, { color: '#E53935' }]}>- Rs. {data.deductions.transport.toLocaleString()}</Text>
                    </View>

                    <View style={[styles.detailRow, styles.totalDeductionRow, { backgroundColor: isDark ? '#331111' : '#FFF9F9' }]}>
                        <Text style={[styles.totalDeductionLabel, { color: currentColors.text }]}>Total Deductions</Text>
                        <Text style={styles.totalDeductionValue}>Rs. {data.totalDeductions.toLocaleString()}</Text>
                    </View>
                </View>

                {/* Supply History */}
                <View style={[styles.sectionCard, { backgroundColor: currentColors.background }]}>
                    <View style={styles.sectionHeader}>
                        <Text style={[styles.sectionTitle, { color: currentColors.text }]}>Daily Supplies</Text>
                        <MaterialCommunityIcons name="calendar-clock" size={20} color={isDark ? '#888' : '#666'} />
                    </View>

                    {data.collections.map((item) => (
                        <View key={item.id} style={[styles.supplyRow, { borderBottomColor: isDark ? '#333' : '#F5F5F5' }]}>
                            <View style={[styles.dateBadge, { backgroundColor: isDark ? '#1B3C23' : '#E8F5E9' }]}>
                                <Text style={[styles.dateText, { color: currentColors.tint }]}>{item.day}</Text>
                                <Text style={[styles.monthAbbr, { color: currentColors.tint }]}>{data.monthName.substring(0, 3)}</Text>
                            </View>
                            <View style={styles.supplyInfo}>
                                <Text style={[styles.supplyWeight, { color: currentColors.text }]}>{item.weight.toFixed(2)} Kg</Text>
                                <Text style={styles.supplyRate}>@ Rs. {item.rate.toFixed(2)}</Text>
                            </View>
                            <View style={styles.incomeInfo}>
                                <Text style={[styles.supplyIncome, { color: currentColors.tint }]}>Rs. {(item.weight * item.rate).toFixed(0)}</Text>
                            </View>
                        </View>
                    ))}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7F5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E5128',
    },
    scrollContent: {
        padding: 20,
    },
    summaryCard: {
        borderRadius: 24,
        padding: 24,
        marginBottom: 20,
        elevation: 8,
        shadowColor: '#1E5128',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    summaryTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
    },
    summaryLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        fontWeight: '600',
    },
    summaryValue: {
        color: '#FFF',
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 5,
    },
    statsGrid: {
        flexDirection: 'row',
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
    },
    statValue: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
        marginTop: 2,
    },
    statDivider: {
        width: 1,
        height: '100%',
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    sectionCard: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
    },
    detailLabel: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },
    detailValue: {
        fontSize: 14,
        color: '#333',
        fontWeight: '700',
    },
    labelWithIcon: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: '#F0F0F0',
        marginVertical: 5,
    },
    totalDeductionRow: {
        backgroundColor: '#FFF9F9',
        paddingHorizontal: 10,
        borderRadius: 8,
        marginTop: 5,
    },
    totalDeductionLabel: {
        fontSize: 14,
        color: '#333',
        fontWeight: 'bold',
    },
    totalDeductionValue: {
        fontSize: 14,
        color: '#E53935',
        fontWeight: 'bold',
    },
    supplyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    dateBadge: {
        width: 50,
        height: 50,
        backgroundColor: '#E8F5E9',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dateText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1E5128',
    },
    monthAbbr: {
        fontSize: 10,
        color: '#1E5128',
        textTransform: 'uppercase',
        fontWeight: '600',
    },
    supplyInfo: {
        flex: 1,
        marginLeft: 15,
    },
    supplyWeight: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
    },
    supplyRate: {
        fontSize: 12,
        color: '#888',
        marginTop: 2,
    },
    incomeInfo: {
        alignItems: 'flex-end',
    },
    supplyIncome: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#1E5128',
    }
});
