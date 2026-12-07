import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

export default function ReportsScreen({ navigation }) {
  const [tab, setTab] = useState('Minggu');

  const chartData = [
    { day: 'Min', val: 50 },
    { day: 'Sen', val: 75 },
    { day: 'Sel', val: 75 },
    { day: 'Rab', val: 100 },
    { day: 'Kam', val: 50 },
    { day: 'Jum', val: 75 },
    { day: 'Sab', val: 75, active: true },
  ];

  const habitSummary = [
    { name: 'Minum air putih', score: '7/7', pct: 100 },
    { name: 'Jalan kaki', score: '6/7', pct: 85 },
    { name: 'Tidur tepat waktu', score: '5/7', pct: 71 },
    { name: 'Baca buku', score: '2/7', pct: 28 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={22} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Reports</Text>
        </View>
        <Text style={styles.subtitle}>Lihat perkembangan kebiasaan sehatmu.</Text>

        {/* Segmented Control */}
        <View style={styles.segmentWrap}>
          {['Hari', 'Minggu', 'Bulan'].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.segmentBtn, tab === item && styles.segmentActive]}
              onPress={() => setTab(item)}
            >
              <Text style={[styles.segmentText, tab === item && styles.segmentTextActive]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Date Selector */}
        <View style={styles.dateSelector}>
          <ChevronLeft size={18} color={COLORS.textMuted} />
          <Text style={styles.dateRange}>15–21 November 2026</Text>
          <ChevronRight size={18} color={COLORS.textMuted} />
        </View>

        {/* Consistency Card */}
        <View style={styles.consistencyCard}>
          <View>
            <Text style={styles.cardKicker}>KONSISTENSI MINGGU INI</Text>
            <Text style={styles.bigStat}>20 dari 28</Text>
            <Text style={styles.cardBlueSub}>target habit tercapai</Text>
            <Text style={styles.cardSmallSub}>7 hari tetap konsisten</Text>
          </View>
          <View style={styles.ringBox}>
            <Text style={styles.ringPct}>71%</Text>
            <Text style={styles.ringLabel}>tercapai</Text>
          </View>
        </View>

        {/* Bar Chart Card */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Progres harian</Text>
          <Text style={styles.chartSub}>Target tercapai (%)</Text>

          <View style={styles.barsRow}>
            {chartData.map((d, idx) => (
              <View key={idx} style={styles.barCol}>
                <Text style={styles.barVal}>{d.val}</Text>
                <View style={styles.barBg}>
                  <View
                    style={[
                      styles.barFill,
                      { height: `${d.val}%` },
                      d.active && { backgroundColor: COLORS.primary },
                    ]}
                  />
                </View>
                <Text style={[styles.barDay, d.active && { color: COLORS.primary, fontWeight: '700' }]}>
                  {d.day}
                </Text>
              </View>
            ))}
          </View>

          <Text style={styles.chartFooter}>Hari ini: 3 dari 4 habit selesai (75%)</Text>
        </View>

        {/* Ringkasan per habit */}
        <Text style={styles.sectionTitle}>Ringkasan per habit</Text>
        {habitSummary.map((h, i) => (
          <View key={i} style={styles.summaryRow}>
            <Text style={styles.habitLabel}>{h.name}</Text>
            <View style={styles.miniTrack}>
              <View style={[styles.miniFill, { width: `${h.pct}%` }]} />
            </View>
            <Text style={styles.scoreText}>{h.score}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 32 },
  topBar: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  backBtn: {
    width: 38, height: 38, borderRadius: 12, backgroundColor: COLORS.surface,
    justifyContent: 'center', alignItems: 'center', marginRight: 12, borderWidth: 1, borderColor: COLORS.border,
  },
  pageTitle: { fontSize: 22, fontWeight: '800', color: COLORS.textDark },
  subtitle: { fontSize: 13, color: COLORS.textMuted, marginBottom: 16 },
  segmentWrap: {
    flexDirection: 'row', backgroundColor: COLORS.primaryLight, borderRadius: 14, padding: 4, marginBottom: 16,
  },
  segmentBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 10 },
  segmentActive: { backgroundColor: COLORS.surface },
  segmentText: { fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  segmentTextActive: { color: COLORS.primary, fontWeight: '700' },
  dateSelector: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 16, paddingHorizontal: 8,
  },
  dateRange: { fontSize: 14, fontWeight: '700', color: COLORS.textDark },
  consistencyCard: {
    backgroundColor: COLORS.primarySoft, borderRadius: 20, padding: 18,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16,
  },
  cardKicker: { fontSize: 10, fontWeight: '700', color: COLORS.primary },
  bigStat: { fontSize: 24, fontWeight: '800', color: COLORS.textDark, marginTop: 4 },
  cardBlueSub: { fontSize: 13, color: COLORS.primary, fontWeight: '600' },
  cardSmallSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 6 },
  ringBox: {
    width: 82, height: 82, borderRadius: 41, borderWidth: 6, borderColor: COLORS.primary,
    backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center',
  },
  ringPct: { fontSize: 20, fontWeight: '800', color: COLORS.textDark },
  ringLabel: { fontSize: 10, color: COLORS.textMuted },
  chartCard: {
    backgroundColor: COLORS.surface, borderRadius: 20, padding: 18,
    borderWidth: 1, borderColor: COLORS.border, marginBottom: 20,
  },
  chartTitle: { fontSize: 16, fontWeight: '800', color: COLORS.textDark },
  chartSub: { fontSize: 11, color: COLORS.textMuted, marginBottom: 16 },
  barsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120, marginBottom: 12 },
  barCol: { alignItems: 'center', flex: 1 },
  barVal: { fontSize: 10, color: COLORS.textMuted, marginBottom: 4 },
  barBg: { width: 22, height: 80, justifyContent: 'flex-end', borderRadius: 8, overflow: 'hidden' },
  barFill: { width: '100%', backgroundColor: '#93B4D4', borderRadius: 8 },
  barDay: { fontSize: 11, color: COLORS.textMuted, marginTop: 6 },
  chartFooter: { fontSize: 11, color: COLORS.primary, fontWeight: '600' },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.textDark, marginBottom: 12 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  habitLabel: { width: 125, fontSize: 13, fontWeight: '600', color: COLORS.textDark },
  miniTrack: { flex: 1, height: 6, backgroundColor: COLORS.primaryLight, borderRadius: 3, marginHorizontal: 10 },
  miniFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 3 },
  scoreText: { width: 32, fontSize: 12, fontWeight: '700', color: COLORS.primary, textAlign: 'right' },
});