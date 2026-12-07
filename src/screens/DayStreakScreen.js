import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

export default function DayStreakScreen({ navigation }) {
  const daysHeader = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
  const achievedDays = [2, 3, 4, 5, 6, 7, 8, 15, 16, 17, 18, 19, 20, 21];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={22} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Day Streak</Text>
        </View>
        <Text style={styles.subtitle}>Konsisten hari ini, lebih sehat esok hari.</Text>

        {/* Top Highlight Card */}
        <View style={styles.heroCard}>
          <View>
            <Text style={styles.kicker}>MINUM AIR PUTIH</Text>
            <View style={styles.streakNumRow}>
              <Text style={styles.hugeNumber}>7</Text>
              <Text style={styles.streakUnit}>hari berturut-turut</Text>
            </View>
            <Text style={styles.heroSub}>15–21 November · Pertahankan ritmemu!</Text>
          </View>
          <View style={styles.bestBox}>
            <Text style={styles.bestLabel}>REKOR TERBAIK</Text>
            <Text style={styles.bestVal}>14 hari</Text>
          </View>
        </View>

        {/* Calendar Card */}
        <View style={styles.calendarCard}>
          <View style={styles.calHeader}>
            <Text style={styles.calMonth}>November 2026</Text>
            <View style={styles.calArrows}>
              <ChevronLeft size={18} color={COLORS.textMuted} style={{ marginRight: 12 }} />
              <ChevronRight size={18} color={COLORS.textMuted} />
            </View>
          </View>

          <View style={styles.weekRow}>
            {daysHeader.map((d) => (
              <Text key={d} style={styles.weekDay}>{d}</Text>
            ))}
          </View>

          {/* Grid November 2026 (Mulai Minggu tgl 1) */}
          <View style={styles.daysGrid}>
            {[null, null, null, null, null, null, 1, ...Array.from({ length: 29 }, (_, i) => i + 2)].map(
              (day, idx) => {
                const isAchieved = day && achievedDays.includes(day);
                const isToday = day === 21;
                return (
                  <View key={idx} style={styles.dayCell}>
                    {day ? (
                      <View
                        style={[
                          styles.dayPill,
                          isAchieved && styles.dayPillActive,
                          isToday && styles.dayPillToday,
                        ]}
                      >
                        <Text style={[styles.dayText, isAchieved && styles.dayTextActive]}>{day}</Text>
                      </View>
                    ) : null}
                  </View>
                );
              }
            )}
          </View>

          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: COLORS.primary }]} />
              <Text style={styles.legendText}>Target tercapai</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: COLORS.amberAccent }]} />
              <Text style={styles.legendText}>Hari ini · 21 Nov</Text>
            </View>
          </View>
        </View>

        {/* Weekly Summary */}
        <View style={styles.weekCard}>
          <View style={styles.weekTop}>
            <Text style={styles.weekTitle}>Minggu ini · 15–21 Nov</Text>
            <Text style={styles.weekScore}>7 / 7 hari</Text>
          </View>
          <Text style={styles.weekSub}>Target air minum tercapai setiap hari.</Text>
          <View style={styles.fullBar} />
        </View>

        {/* Pencapaianmu */}
        <Text style={styles.sectionTitle}>Pencapaianmu!</Text>
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: COLORS.primaryLight }]}>
            <Text style={styles.statTop}>Konsisten</Text>
            <Text style={styles.statNum}>7</Text>
            <Text style={styles.statBot}>Hari beruntun</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statTop}>Habit selesai</Text>
            <Text style={styles.statNum}>20</Text>
            <Text style={styles.statBot}>Minggu ini</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statTop}>Rekor terbaik</Text>
            <Text style={styles.statNum}>14</Text>
            <Text style={styles.statBot}>Hari beruntun</Text>
          </View>
        </View>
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
  heroCard: {
    backgroundColor: COLORS.primarySoft, borderRadius: 20, padding: 18,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16,
  },
  kicker: { fontSize: 10, fontWeight: '700', color: COLORS.primary },
  streakNumRow: { flexDirection: 'row', alignItems: 'baseline', marginVertical: 4 },
  hugeNumber: { fontSize: 38, fontWeight: '800', color: COLORS.textDark, marginRight: 8 },
  streakUnit: { fontSize: 13, fontWeight: '600', color: COLORS.primary },
  heroSub: { fontSize: 11, color: COLORS.primary },
  bestBox: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, alignItems: 'center' },
  bestLabel: { fontSize: 9, fontWeight: '700', color: COLORS.primary },
  bestVal: { fontSize: 18, fontWeight: '800', color: COLORS.textDark, marginTop: 4 },
  calendarCard: {
    backgroundColor: COLORS.surface, borderRadius: 20, padding: 16,
    borderWidth: 1, borderColor: COLORS.border, marginBottom: 14,
  },
  calHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  calMonth: { fontSize: 16, fontWeight: '800', color: COLORS.textDark },
  calArrows: { flexDirection: 'row' },
  weekRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  weekDay: { width: 34, textAlign: 'center', fontSize: 11, color: COLORS.textMuted, fontWeight: '600' },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: { width: '14.28%', alignItems: 'center', marginVertical: 4 },
  dayPill: { width: 32, height: 28, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  dayPillActive: { backgroundColor: COLORS.primary },
  dayPillToday: { borderWidth: 2, borderColor: COLORS.amberAccent },
  dayText: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },
  dayTextActive: { color: '#FFFFFF', fontWeight: '700' },
  legendRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 14, paddingTop: 10, borderTopWidth: 1, borderTopColor: COLORS.border },
  legendItem: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  legendText: { fontSize: 11, color: COLORS.textMuted },
  weekCard: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: COLORS.border, marginBottom: 18,
  },
  weekTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  weekTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textDark },
  weekScore: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  weekSub: { fontSize: 11, color: COLORS.textMuted, marginBottom: 10 },
  fullBar: { height: 6, backgroundColor: COLORS.primary, borderRadius: 3 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.textDark, marginBottom: 10 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: {
    flex: 1, backgroundColor: COLORS.surface, borderRadius: 16, padding: 12,
    alignItems: 'center', borderWidth: 1, borderColor: COLORS.border,
  },
  statTop: { fontSize: 11, fontWeight: '700', color: COLORS.textDark },
  statNum: { fontSize: 22, fontWeight: '800', color: COLORS.primary, marginVertical: 4 },
  statBot: { fontSize: 10, color: COLORS.textMuted },
});