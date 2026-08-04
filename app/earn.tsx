import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

const MONTHLY_DATA = [
    { id: 1, month: 'Jan', income: 40810, deductions: 4500, advanced: 2000, fertilizer: 2500, collections: [{ date: 'Jan 04', weight: 100 }, { date: 'Jan 14', weight: 120 }] },
    { id: 2, month: 'Feb', income: 38500, deductions: 3000, advanced: 1000, fertilizer: 2000, collections: [{ date: 'Feb 05', weight: 110 }, { date: 'Feb 18', weight: 100 }] },
    { id: 3, month: 'Mar', income: 32000, deductions: 2500, advanced: 500, fertilizer: 2000, collections: [{ date: 'Mar 10', weight: 90 }, { date: 'Mar 25', weight: 85 }] },
    { id: 4, month: 'Apr', income: 45000, deductions: 6000, advanced: 3000, fertilizer: 3000, collections: [{ date: 'Apr 02', weight: 125 }, { date: 'Apr 20', weight: 115 }] },
    { id: 5, month: 'May', income: 42000, deductions: 5000, advanced: 2000, fertilizer: 3000, collections: [{ date: 'May 08', weight: 110 }, { date: 'May 22', weight: 115 }] },
    { id: 6, month: 'Jun', income: 39000, deductions: 4000, advanced: 1500, fertilizer: 2500, collections: [{ date: 'Jun 12', weight: 105 }, { date: 'Jun 28', weight: 105 }] },
    { id: 7, month: 'Jul', income: 35000, deductions: 3500, advanced: 1000, fertilizer: 2500, collections: [{ date: 'Jul 05', weight: 95 }, { date: 'Jul 20', weight: 95 }] },
    { id: 8, month: 'Aug', income: 37000, deductions: 3000, advanced: 1000, fertilizer: 2000, collections: [{ date: 'Aug 10', weight: 100 }, { date: 'Aug 25', weight: 100 }] },
    { id: 9, month: 'Sep', income: 41000, deductions: 4500, advanced: 2000, fertilizer: 2500, collections: [{ date: 'Sep 04', weight: 110 }, { date: 'Sep 18', weight: 110 }] },
    { id: 10, month: 'Oct', income: 43000, deductions: 5000, advanced: 2500, fertilizer: 2500, collections: [{ date: 'Oct 12', weight: 115 }, { date: 'Oct 26', weight: 115 }] },
    { id: 11, month: 'Nov', income: 38000, deductions: 3500, advanced: 1500, fertilizer: 2000, collections: [{ date: 'Nov 08', weight: 105 }, { date: 'Nov 22', weight: 100 }] },
    { id: 12, month: 'Dec', income: 46000, deductions: 6500, advanced: 3500, fertilizer: 3000, collections: [{ date: 'Dec 05', weight: 125 }, { date: 'Dec 20', weight: 125 }] },
];

export default function EarnScreen() {
    const { signOut } = useAuth();
    const colorScheme = useColorScheme() ?? 'light';
    const currentColors = Colors[colorScheme];
    const isDark = colorScheme === 'dark';

    const [selectedMonthId, setSelectedMonthId] = useState(1);
    const currentRate = 185.50; // Rs. per 1 Kg
    const maxIncome = Math.max(...MONTHLY_DATA.map(d => d.income));

    const selectedMonthData = MONTHLY_DATA.find(d => d.id === selectedMonthId) || MONTHLY_DATA[0];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#F7F9F7' }]}>
            <StatusBar style={isDark ? "light" : "dark"} />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: currentColors.background, borderBottomColor: isDark ? '#333' : '#EEE' }]}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={currentColors.tint} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: currentColors.text }]}>Earnings & Rates</Text>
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

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Current Rate Card */}
                <LinearGradient
                    colors={['#1E5128', '#4CAF50']}
                    style={styles.rateCard}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                >
                    <View style={styles.rateInfo}>
                        <MaterialCommunityIcons name="leaf" size={32} color="#FFF" />
                        <Text style={styles.rateLabel}>Current Tea Rate</Text>
                        <Text style={styles.rateSubLabel}>(Per 1 Kg)</Text>
                    </View>
                    <View style={styles.rateValueContainer}>
                        <Text style={styles.currencySymbol}>Rs.</Text>
                        <Text style={styles.rateValue}>{currentRate.toFixed(2)}</Text>
                    </View>
                </LinearGradient>

                {/* Month Selector */}
                <View style={styles.monthSelectorSection}>
                    <Text style={[styles.sectionTitle, { color: isDark ? '#AAA' : '#333' }]}>Select Month</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.monthSelectorScroll}>
                        {MONTHLY_DATA.map(m => (
                            <TouchableOpacity
                                key={m.id}
                                style={[
                                    styles.monthBtn,
                                    { backgroundColor: isDark ? '#1E1E1E' : '#FFF', borderColor: isDark ? '#333' : '#EEE' },
                                    selectedMonthId === m.id && styles.monthBtnActive
                                ]}
                                onPress={() => setSelectedMonthId(m.id)}
                            >
                                <Text style={[
                                    styles.monthBtnText,
                                    { color: isDark ? '#888' : '#666' },
                                    selectedMonthId === m.id && styles.monthBtnTextActive
                                ]}>
                                    {m.month}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Selected Month Income Card */}
                <View style={[styles.monthlyIncomeCard, { backgroundColor: currentColors.background }]}>
                    <View style={[styles.incomeHeader, { borderBottomColor: isDark ? '#333' : '#F0F0F0' }]}>
                        <View>
                            <Text style={[styles.incomeTitleSub, { color: currentColors.text }]}>{selectedMonthData.month} Summary</Text>
                            <Text style={styles.incomeSubtitle}>Based on collection</Text>
                        </View>
                        <Ionicons name="calendar" size={24} color={currentColors.tint} />
                    </View>
                    <View style={styles.collectionRows}>
                        {selectedMonthData.collections.map((c, i) => (
                            <View key={i} style={styles.collectionRow}>
                                <Text style={[styles.collectionDate, { color: isDark ? '#888' : '#666' }]}>{c.date}</Text>
                                <Text style={[styles.collectionAmount, { color: currentColors.text }]}>{c.weight.toFixed(2)} Kg</Text>
                            </View>
                        ))}
                    </View>
                    <View style={[styles.totalWeightRow, { borderTopColor: isDark ? '#333' : '#F0F0F0' }]}>
                        <Text style={[styles.totalLabel, { color: currentColors.text }]}>Total Weight</Text>
                        <Text style={[styles.totalValue, { color: currentColors.tint }]}>{(selectedMonthData.income / currentRate).toFixed(2)} Kg</Text>
                    </View>

                    <View style={styles.detailsSection}>
                        <View style={styles.detailRow}>
                            <Text style={[styles.detailLabel, { color: isDark ? '#888' : '#666' }]}>Gross Income</Text>
                            <Text style={[styles.detailValue, { color: currentColors.text }]}>Rs. {selectedMonthData.income.toLocaleString()}</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Text style={[styles.detailLabel, { color: isDark ? '#888' : '#666' }]}>Fertilizer Deductions</Text>
                            <Text style={[styles.detailValue, { color: '#FF5252' }]}>- Rs. {selectedMonthData.fertilizer.toLocaleString()}</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Text style={[styles.detailLabel, { color: isDark ? '#888' : '#666' }]}>Advanced Taken</Text>
                            <Text style={[styles.detailValue, { color: '#FF5252' }]}>- Rs. {selectedMonthData.advanced.toLocaleString()}</Text>
                        </View>
                    </View>

                    <View style={[styles.finalIncomeRow, { backgroundColor: isDark ? '#1B3C23' : '#E8F5E9' }]}>
                        <Text style={[styles.finalIncomeLabel, { color: isDark ? '#A5D6A7' : '#1E5128' }]}>Net Income</Text>
                        <Text style={[styles.finalIncomeValue, { color: isDark ? '#A5D6A7' : '#1E5128' }]}>Rs. {(selectedMonthData.income - selectedMonthData.fertilizer - selectedMonthData.advanced).toLocaleString()}</Text>
                    </View>
                </View>

                {/* Chart Section */}
                <View style={[styles.chartSection, { backgroundColor: currentColors.background }]}>
                    <View style={styles.sectionHeader}>
                        <Text style={[styles.sectionTitle, { color: currentColors.text, marginBottom: 5 }]}>Income History</Text>
                        <Text style={styles.sectionSubtitle}>Last 12 Months</Text>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View style={styles.chartContainer}>
                            <View style={styles.barsArea}>
                                {MONTHLY_DATA.map((data, index) => (
                                    <View key={index} style={styles.barWrapper}>
                                        <View style={[styles.barBackground, { backgroundColor: isDark ? '#333' : '#F5F5F5' }]}>
                                            <LinearGradient
                                                colors={selectedMonthId === data.id ? ['#8BC34A', '#1B5E20'] : (isDark ? ['#444', '#555'] : ['#E0E0E0', '#BDBDBD'])}
                                                style={[
                                                    styles.barFill,
                                                    { height: `${(data.income / maxIncome) * 100}%` }
                                                ]}
                                            />
                                        </View>
                                        <Text style={[styles.monthName, selectedMonthId === data.id && { color: currentColors.tint, fontWeight: 'bold' }]}>{data.month}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </ScrollView>
                </View>

                {/* Info Card */}
                <View style={[styles.infoCard, { backgroundColor: isDark ? '#1B3C23' : '#E8F5E9' }]}>
                    <Ionicons name="information-circle" size={24} color={isDark ? '#A5D6A7' : '#1E5128'} />
                    <Text style={[styles.infoText, { color: isDark ? '#A5D6A7' : '#2E7D32' }]}>
                        Rates are updated daily based on the regional tea market auction.
                    </Text>
                </View>

            </ScrollView>
        </SafeAreaView >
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
        borderBottomColor: '#EEE',
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    logoutButtonSmall: {
        padding: 5,
        backgroundColor: '#FFEAEA',
        borderRadius: 8,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    rateCard: {
        borderRadius: 20,
        padding: 25,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: 20,
        marginVertical: 20,
        elevation: 5,
        shadowColor: '#1E5128',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    rateInfo: {
        flex: 1,
    },
    rateLabel: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 8,
    },
    rateSubLabel: {
        color: '#E0E0E0',
        fontSize: 12,
    },
    rateValueContainer: {
        alignItems: 'flex-end',
    },
    currencySymbol: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
    rateValue: {
        color: '#FFF',
        fontSize: 32,
        fontWeight: 'bold',
    },
    monthSelectorSection: {
        marginBottom: 25,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    monthSelectorScroll: {
        paddingRight: 20,
    },
    monthBtn: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: '#FFF',
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#EEE',
    },
    monthBtnActive: {
        backgroundColor: '#1E5128',
        borderColor: '#1E5128',
    },
    monthBtnText: {
        fontSize: 14,
        color: '#666',
        fontWeight: '600',
    },
    monthBtnTextActive: {
        color: '#FFF',
    },
    monthlyIncomeCard: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 20,
        marginHorizontal: 20,
        marginBottom: 25,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    incomeHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
        paddingBottom: 10,
    },
    incomeTitleSub: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    incomeSubtitle: {
        fontSize: 12,
        color: '#888',
    },
    collectionRows: {
        marginBottom: 15,
    },
    collectionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    collectionDate: {
        fontSize: 14,
        color: '#666',
    },
    collectionAmount: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    totalWeightRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
        marginBottom: 15,
    },
    totalLabel: {
        fontSize: 14,
        color: '#333',
        fontWeight: 'bold',
    },
    totalValue: {
        fontSize: 14,
        color: '#1E5128',
        fontWeight: 'bold',
    },
    detailsSection: {
        marginBottom: 15,
        paddingTop: 10,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    detailLabel: {
        fontSize: 14,
        color: '#666',
    },
    detailValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
    },
    finalIncomeRow: {
        backgroundColor: '#E8F5E9',
        padding: 15,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    finalIncomeLabel: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#1E5128',
    },
    finalIncomeValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E5128',
    },
    chartSection: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 20,
        marginHorizontal: 20,
        marginBottom: 25,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    sectionHeader: {
        marginBottom: 20,
    },
    sectionSubtitle: {
        fontSize: 14,
        color: '#888',
    },
    chartContainer: {
        flexDirection: 'row',
        paddingRight: 20,
    },
    barsArea: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        height: 160,
    },
    barWrapper: {
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    barBackground: {
        width: 14,
        height: '100%',
        backgroundColor: '#F5F5F5',
        borderRadius: 7,
        justifyContent: 'flex-end',
        overflow: 'hidden',
    },
    barFill: {
        width: '100%',
        borderRadius: 7,
    },
    monthName: {
        marginTop: 10,
        fontSize: 10,
        fontWeight: 'bold',
        color: '#888',
    },
    infoCard: {
        flexDirection: 'row',
        backgroundColor: '#E8F5E9',
        padding: 15,
        marginHorizontal: 20,
        borderRadius: 15,
        alignItems: 'center',
        gap: 12,
    },
    infoText: {
        flex: 1,
        fontSize: 13,
        color: '#2E7D32',
        lineHeight: 18,
    }
});
