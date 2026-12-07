import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { ChevronLeft, Droplet, Footprints, Moon, BookOpen, Minus, Plus } from 'lucide-react-native';
import { COLORS } from '../theme/colors';
import {
  getHabitProgressAnalytics,
  submitProgressAndUpdate,
} from '../services/habitRpcService';

const USER_ID = 3;
const HABIT_ID = 2;
const DEFAULT_TARGET = 2.0;
const MAX_DAILY_LITERS = 3.0;
const STEP_AMOUNT = 0.25;

function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getFormattedTodayLabel() {
  const formatted = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function getAnalyticsRange(todayIso) {
  const [yearStr, monthStr] = todayIso.split('-');
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;

  const startDate = `${yearStr}-${monthStr}-01`;
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  const endDate = `${yearStr}-${monthStr}-${String(lastDay).padStart(2, '0')}`;

  return { startDate, endDate };
}

export default function QuickLogScreen({ navigation }) {
  const [habitTitle, setHabitTitle] = useState('Minum air putih');
  const [habitUnit, setHabitUnit] = useState('liter');
  const [dailyTarget, setDailyTarget] = useState(DEFAULT_TARGET);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [addAmount, setAddAmount] = useState(0.5);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const todayIso = getTodayIsoDate();
  const todayLabel = getFormattedTodayLabel();

  const fetchAnalytics = useCallback(async (isMountedRef = { current: true }) => {
    setIsLoading(true);
    try {
      const { startDate, endDate } = getAnalyticsRange(todayIso);
      const data = await getHabitProgressAnalytics({
        p_user_id: USER_ID,
        p_habit_id: HABIT_ID,
        p_start_date: startDate,
        p_end_date: endDate,
      });

      if (!isMountedRef.current || !data) return;

      if (data.success === false) {
        if (data.message) {
          console.log('Info analitik RPC:', data.message);
        }
        return;
      }

      if (typeof data.title === 'string' && data.title.trim()) {
        setHabitTitle(data.title.trim());
      }
      if (typeof data.unit === 'string' && data.unit.trim()) {
        setHabitUnit(data.unit.trim());
      }

      if (Array.isArray(data.series)) {
        const todayEntry = data.series.find((item) => item?.date === todayIso);
        if (todayEntry) {
          if (typeof todayEntry.total_value === 'number') {
            setCurrentProgress(todayEntry.total_value);
          }
          if (typeof todayEntry.daily_target === 'number' && todayEntry.daily_target > 0) {
            setDailyTarget(todayEntry.daily_target);
          }
        } else {
          setCurrentProgress(0);
        }
      }
    } catch (err) {
      console.log('Gagal memuat analitik habit:', err?.message || err);
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [todayIso]);

  useEffect(() => {
    const isMountedRef = { current: true };
    fetchAnalytics(isMountedRef);

    return () => {
      isMountedRef.current = false;
    };
  }, [fetchAnalytics]);

  const handleDecrease = () => {
    setAddAmount((prev) => Math.max(STEP_AMOUNT, +(prev - STEP_AMOUNT).toFixed(2)));
  };

  const handleIncrease = () => {
    setAddAmount((prev) => +(prev + STEP_AMOUNT).toFixed(2));
  };

  const handleSave = async () => {
    if (isSaving) return;

    if (addAmount <= 0) {
      Alert.alert('Input Tidak Valid', 'Jumlah yang ditambahkan harus lebih dari 0.');
      return;
    }

    const projectedTotal = +(currentProgress + addAmount).toFixed(2);
    if (projectedTotal > MAX_DAILY_LITERS) {
      Alert.alert(
        'Validasi Gagal (BR-01)',
        `Total konsumsi air harian tidak boleh melebihi ${MAX_DAILY_LITERS} liter.`
      );
      return;
    }

    setIsSaving(true);
    try {
      const idempotencyKey = `quicklog-${USER_ID}-${HABIT_ID}-${todayIso}-${Date.now()}`;
      const result = await submitProgressAndUpdate({
        p_user_id: USER_ID,
        p_habit_id: HABIT_ID,
        p_value: addAmount,
        p_logged_date: todayIso,
        p_is_quick_log: true,
        p_idempotency_key: idempotencyKey,
      });

      if (result && result.success === false) {
        Alert.alert(
          'Gagal Menyimpan',
          result.message || 'Progres tidak dapat disimpan ke server.'
        );
        return;
      }

const renderHabitIcon = () => {
  const text = `${habitTitle} ${habitUnit}`.toLowerCase();
  if (text.includes('air') || text.includes('minum') || text.includes('liter') || text.includes('gelas')) {
    return <Droplet size={22} color={COLORS.primary} />;
  }
  if (text.includes('jalan') || text.includes('lari') || text.includes('langkah') || text.includes('km')) {
    return <Footprints size={22} color={COLORS.primary} />;
  }
  if (text.includes('tidur') || text.includes('jam')) {
    return <Moon size={22} color={COLORS.primary} />;
  }
  return <BookOpen size={22} color={COLORS.primary} />;
};

      const nextProgress =
        typeof result?.total_value === 'number'
          ? result.total_value
          : typeof result?.current_value === 'number'
          ? result.current_value
          : projectedTotal;

      setCurrentProgress(nextProgress);
      Alert.alert(
        'Progres Tersimpan',
        `Total progres hari ini menjadi ${nextProgress} / ${dailyTarget} L.`
      );
      navigation.goBack();
    } catch (err) {
      Alert.alert(
        'Gagal Menyimpan',
        err?.message || 'Terjadi kendala saat mengirim progres ke database.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const safeTarget = dailyTarget > 0 ? dailyTarget : DEFAULT_TARGET;
  const progressRatio = Math.min(100, Math.max(0, (currentProgress / safeTarget) * 100));

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={22} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Quick Log</Text>
        </View>
        <Text style={styles.subtitle}>Catat langkah kecil hari ini.</Text>

        {/* Current Progress Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <View style={styles.iconBox}>
              <Droplet size={22} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.habitName}>{habitTitle}</Text>
              <Text style={styles.habitTarget}>
                Target harian · {safeTarget} {habitUnit}
              </Text>
            </View>
          </View>
          <View style={styles.progressNumbers}>
            <Text style={styles.progressLabel}>Progres saat ini</Text>
            <Text style={styles.progressVal}>
              {isLoading ? '...' : currentProgress}{' '}
              <Text style={styles.progressTotal}>/ {safeTarget} L</Text>
            </Text>
          </View>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: `${progressRatio}%` }]} />
          </View>
        </View>

        {/* Input Stepper */}
        <Text style={styles.fieldLabel}>Jumlah yang Ditambahkan</Text>
        <View style={styles.inputBox}>
          <Text style={styles.amountText}>{addAmount}</Text>
          <Text style={styles.unitLabel}>{habitUnit}</Text>
          <View style={styles.btnGroup}>
            <TouchableOpacity
              style={styles.stepSquare}
              onPress={handleDecrease}
              disabled={isSaving}
            >
              <Minus size={18} color={COLORS.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.stepSquare}
              onPress={handleIncrease}
              disabled={isSaving}
            >
              <Plus size={18} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.helperText}>Kelipatan 0,25 L · Jumlah harus lebih dari 0.</Text>

        {/* Date Display */}
        <Text style={styles.fieldLabel}>Tanggal</Text>
        <View style={styles.dateBox}>
          <Text style={styles.dateText}>{todayLabel}</Text>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Setiap teguk berarti.</Text>
          <Text style={styles.infoDesc}>
            Tambahkan progres ke catatan hari ini. Jumlah yang ditambahkan akan digabungkan dengan progres sebelumnya.
          </Text>
        </View>

        <View style={styles.notePill}>
          <Text style={styles.notePillText}>Progres baru akan ditambahkan, bukan menggantikan.</Text>
        </View>

        <TouchableOpacity
          style={[styles.primaryBtn, isSaving && styles.disabledBtn]}
          onPress={handleSave}
          disabled={isSaving}
        >
          {isSaving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.primaryBtnText}>Simpan Progres</Text>
          )}
        </TouchableOpacity>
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
  subtitle: { fontSize: 13, color: COLORS.textMuted, marginBottom: 18 },
  summaryCard: { backgroundColor: COLORS.primarySoft, borderRadius: 20, padding: 18, marginBottom: 20 },
  summaryTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  iconBox: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  habitName: { fontSize: 16, fontWeight: '800', color: COLORS.textDark },
  habitTarget: { fontSize: 12, color: COLORS.primary, marginTop: 2 },
  progressNumbers: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 },
  progressLabel: { fontSize: 12, color: COLORS.primary, fontWeight: '600' },
  progressVal: { fontSize: 22, fontWeight: '800', color: COLORS.textDark },
  progressTotal: { fontSize: 13, fontWeight: '600', color: COLORS.primary },
  barTrack: { height: 8, backgroundColor: '#FFFFFF', borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 4 },
  fieldLabel: { fontSize: 13, fontWeight: '700', color: COLORS.textDark, marginBottom: 8 },
  inputBox: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 12, paddingLeft: 18,
    flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border,
  },
  amountText: { fontSize: 18, fontWeight: '800', color: COLORS.textDark, flex: 1 },
  unitLabel: { fontSize: 14, color: COLORS.textMuted, marginRight: 16 },
  btnGroup: { flexDirection: 'row', gap: 8 },
  stepSquare: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center',
  },
  helperText: { fontSize: 11, color: COLORS.textMuted, marginTop: 6, marginBottom: 16 },
  dateBox: {
    backgroundColor: COLORS.surface, borderRadius: 14, padding: 15,
    borderWidth: 1, borderColor: COLORS.border, marginBottom: 16,
  },
  dateText: { fontSize: 14, color: COLORS.textMuted, fontWeight: '500' },
  infoCard: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: COLORS.border, marginBottom: 12,
  },
  infoTitle: { fontSize: 15, fontWeight: '800', color: COLORS.textDark, marginBottom: 4 },
  infoDesc: { fontSize: 12, color: COLORS.textMuted, lineHeight: 18 },
  notePill: { backgroundColor: COLORS.primaryLight, borderRadius: 12, padding: 12, marginBottom: 18 },
  notePillText: { fontSize: 12, color: COLORS.primary, fontWeight: '600' },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  disabledBtn: { opacity: 0.6 },
});