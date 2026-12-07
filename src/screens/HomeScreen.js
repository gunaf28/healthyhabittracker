import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Bell, Flame, Award, Droplet, Footprints, Moon, BookOpen, Check } from 'lucide-react-native';
import { COLORS } from '../theme/colors';
import { supabase } from '../lib/supabase';
import { submitProgressAndUpdate } from '../services/habitRpcService';

const ACTIVE_USER_ID = 3;

function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTodayHeaderLabel() {
  const formatted = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function inferHabitIcon(title = '', unit = '') {
  const text = `${title} ${unit}`.toLowerCase();
  if (text.includes('air') || text.includes('minum') || text.includes('liter') || text.includes('gelas')) {
    return 'water';
  }
  if (text.includes('jalan') || text.includes('lari') || text.includes('langkah') || text.includes('km')) {
    return 'walk';
  }
  if (text.includes('tidur') || text.includes('jam')) {
    return 'sleep';
  }
  return 'book';
}

function formatNumberDisplay(num) {
  const n = Number(num) || 0;
  return Number.isInteger(n) ? new Intl.NumberFormat('id-ID').format(n) : String(n);
}

function buildHabitSubtitle(currentVal, targetVal, unit, isCompleted) {
  const curLabel = formatNumberDisplay(currentVal);
  const tgtLabel = formatNumberDisplay(targetVal);
  const unitLabel = unit ? ` ${unit}` : '';
  if (isCompleted) {
    return `${curLabel} dari ${tgtLabel}${unitLabel} · Target tercapai`;
  }
  if (currentVal > 0) {
    return `${curLabel} dari ${tgtLabel}${unitLabel} · Sedang berjalan`;
  }
  return `${curLabel} dari ${tgtLabel}${unitLabel} · Belum mulai`;
}

export default function HomeScreen({ navigation }) {
  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const dateHeaderLabel = useMemo(() => getTodayHeaderLabel(), []);

  const [habits, setHabits] = useState([]);
  const [streakInfo, setStreakInfo] = useState({
    currentStreak: 0,
    lastCompletedDate: null,
  });
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadHomeData = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const { data: habitRows, error: habitErr } = await supabase
        .from('habits')
        .select('id, user_id, title, unit, status')
        .order('id', { ascending: true });

      if (habitErr) {
        console.log('Gagal mengambil habits:', habitErr.message);
        return;
      }

      const list = habitRows || [];
      if (list.length === 0) {
        setHabits([]);
        setStreakInfo({ currentStreak: 0, lastCompletedDate: null });
        return;
      }

      const habitIds = list.map((h) => h.id);

      const [targetsRes, logsRes, streaksRes] = await Promise.all([
        supabase
          .from('targets')
          .select('id, habit_id, daily_target, updated_at')
          .in('habit_id', habitIds)
          .order('updated_at', { ascending: false })
          .order('id', { ascending: false }),
        supabase
          .from('progress_logs')
          .select('habit_id, value, lifecycle_state, logged_date')
          .in('habit_id', habitIds)
          .eq('logged_date', todayIso),
        supabase
          .from('streaks')
          .select('habit_id, current_streak, longest_streak, last_completed_date')
          .in('habit_id', habitIds),
      ]);

      const latestTargetByHabit = new Map();
      (targetsRes.data || []).forEach((t) => {
        if (!latestTargetByHabit.has(t.habit_id)) {
          latestTargetByHabit.set(t.habit_id, Number(t.daily_target) || 1);
        }
      });

      const progressByHabit = new Map();
      (logsRes.data || []).forEach((log) => {
        const val = Number(log.value) || 0;
        const prev = progressByHabit.get(log.habit_id) || { value: 0, achieved: false };
        progressByHabit.set(log.habit_id, {
          value: prev.value + val,
          achieved: prev.achieved || log.lifecycle_state === 'TargetAchieved',
        });
      });

      let maxStreak = 0;
      let latestCompleted = null;
      (streaksRes.data || []).forEach((s) => {
        const cur = Number(s.current_streak) || 0;
        if (cur > maxStreak) maxStreak = cur;
        if (s.last_completed_date && (!latestCompleted || s.last_completed_date > latestCompleted)) {
          latestCompleted = s.last_completed_date;
        }
      });

      const formattedHabits = list.map((h) => {
        const unit = h.unit || 'unit';
        const dailyTarget = latestTargetByHabit.get(h.id) ?? 1;
        const prog = progressByHabit.get(h.id) || { value: 0, achieved: false };
        const completed = prog.achieved || prog.value >= dailyTarget;

        return {
          id: h.id,
          habit_id: h.id,
          user_id: h.user_id ?? ACTIVE_USER_ID,
          name: h.title,
          title: h.title,
          unit,
          daily_target: dailyTarget,
          current_value: prog.value,
          sub: buildHabitSubtitle(prog.value, dailyTarget, unit, completed),
          completed,
          icon: inferHabitIcon(h.title, unit),
        };
      });

      setHabits(formattedHabits);
      setStreakInfo({
        currentStreak: maxStreak,
        lastCompletedDate: latestCompleted,
      });
    } catch (err) {
      console.log('Error memuat HomeScreen:', err?.message || err);
    } finally {
      setIsRefreshing(false);
    }
  }, [todayIso]);

  useFocusEffect(
    useCallback(() => {
      loadHomeData();
    }, [loadHomeData])
  );

  const toggleHabit = async (item) => {
    const remaining = Math.max(0, Number((item.daily_target - item.current_value).toFixed(2)));
    const amountToLog = remaining > 0 ? remaining : item.daily_target > 0 ? item.daily_target : 1;

    try {
      await submitProgressAndUpdate({
        p_user_id: item.user_id || ACTIVE_USER_ID,
        p_habit_id: item.id,
        p_value: amountToLog,
        p_logged_date: todayIso,
        p_is_quick_log: true,
        p_idempotency_key: `home-check-${ACTIVE_USER_ID}-${item.id}-${todayIso}-${Date.now()}`,
      });
      await loadHomeData();
    } catch (err) {
      console.log('Gagal memperbarui status habit:', err?.message || err);
    }
  };

  const completedCount = habits.filter((h) => h.completed).length;
  const percentage = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  const renderIcon = (type) => {
    switch (type) {
      case 'water': return <Droplet size={20} color={COLORS.primary} />;
      case 'walk': return <Footprints size={20} color={COLORS.primary} />;
      case 'sleep': return <Moon size={20} color={COLORS.primary} />;
      default: return <BookOpen size={20} color={COLORS.primary} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={loadHomeData} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.dateText}>{dateHeaderLabel}</Text>
            <Text style={styles.greeting}>Halo, Alya!</Text>
          </View>
          <TouchableOpacity style={styles.notifBtn} onPress={() => navigation.navigate('Reminder')}>
            <Bell size={22} color={COLORS.primary} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>

        {/* Progress Banner */}
        <View style={styles.progressCard}>
          <View style={styles.progressTextCol}>
            <Text style={styles.progressLabel}>PROGRES HARI INI</Text>
            <Text style={styles.progressHeadline}>Kamu hebat,{'\n'}terus lanjutkan!</Text>
            <Text style={styles.progressSub}>
              {completedCount} dari {habits.length} habit selesai
            </Text>
          </View>
          <View style={styles.circleRing}>
            <Text style={styles.percentText}>{percentage}%</Text>
            <Text style={styles.percentSub}>tercapai</Text>
          </View>
        </View>

        {/* Streak Card */}
        <TouchableOpacity style={styles.streakCard} onPress={() => navigation.navigate('DayStreak')}>
          <View style={styles.streakIconBox}>
            <Flame size={22} color={COLORS.amberAccent} />
          </View>
          <View style={styles.streakInfo}>
            <Text style={styles.streakTitle}>{streakInfo.currentStreak} hari berturut-turut</Text>
            <Text style={styles.streakSub}>
              {streakInfo.lastCompletedDate
                ? `Terakhir tercapai ${streakInfo.lastCompletedDate}`
                : 'Mulai catat progres harianmu'}
            </Text>
          </View>
          <Award size={22} color={COLORS.amberAccent} />
        </TouchableOpacity>

        {/* Habit List */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Habit hari ini</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Challenge')}>
            <Text style={styles.challengeLink}>Lihat Challenge →</Text>
          </TouchableOpacity>
        </View>

        {habits.map((item) => (
          <TouchableOpacity
            key={String(item.id)}
            style={styles.habitCard}
            onPress={() =>
              navigation.navigate('QuickLog', {
                habitId: item.id,
                habit_id: item.id,
                userId: item.user_id,
                habit: item,
              })
            }
          >
            <View style={styles.habitIconBox}>{renderIcon(item.icon)}</View>
            <View style={styles.habitBody}>
              <Text style={styles.habitName}>{item.name}</Text>
              <Text style={styles.habitSub}>{item.sub}</Text>
            </View>
            <TouchableOpacity
              style={[styles.checkbox, item.completed && styles.checkboxChecked]}
              onPress={() => toggleHabit(item)}
            >
              {item.completed && <Check size={14} color="#FFFFFF" strokeWidth={3} />}
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { padding: 20, paddingBottom: 30 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  dateText: { fontSize: 12, color: COLORS.textMuted },
  greeting: { fontSize: 24, fontWeight: '800', color: COLORS.textDark, marginTop: 2 },
  notifBtn: {
    width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.surface,
    justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border,
  },
  notifDot: {
    position: 'absolute', top: 10, right: 11, width: 8, height: 8,
    borderRadius: 4, backgroundColor: COLORS.amberAccent,
  },
  progressCard: {
    backgroundColor: COLORS.primaryLight, borderRadius: 20, padding: 20,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14,
  },
  progressTextCol: { flex: 1 },
  progressLabel: { fontSize: 10, fontWeight: '700', color: COLORS.primary, letterSpacing: 0.8 },
  progressHeadline: { fontSize: 18, fontWeight: '800', color: COLORS.textDark, marginVertical: 6 },
  progressSub: { fontSize: 12, color: COLORS.textMuted },
  circleRing: {
    width: 84, height: 84, borderRadius: 42, borderWidth: 6, borderColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.surface,
  },
  percentText: { fontSize: 20, fontWeight: '800', color: COLORS.textDark },
  percentSub: { fontSize: 10, color: COLORS.textMuted },
  streakCard: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, flexDirection: 'row',
    alignItems: 'center', marginBottom: 22, borderWidth: 1, borderColor: COLORS.border,
  },
  streakIconBox: {
    width: 42, height: 42, borderRadius: 12, backgroundColor: COLORS.amberBg,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  streakInfo: { flex: 1 },
  streakTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textDark },
  streakSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: COLORS.textDark },
  challengeLink: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  habitCard: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, flexDirection: 'row',
    alignItems: 'center', marginBottom: 10, borderWidth: 1, borderColor: COLORS.border,
  },
  habitIconBox: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  habitBody: { flex: 1 },
  habitName: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
  habitSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  checkbox: {
    width: 24, height: 24, borderRadius: 7, borderWidth: 1.5, borderColor: COLORS.textLight,
    justifyContent: 'center', alignItems: 'center',
  },
  checkboxChecked: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
});