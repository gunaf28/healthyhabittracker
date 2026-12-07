import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { ChevronLeft, Droplet, Footprints, Moon, Minus, Plus, ChevronDown, Info } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

export default function SetTargetScreen({ navigation }) {
  const [waterTarget, setWaterTarget] = useState(2);
  const [walkTarget, setWalkTarget] = useState(5000);
  const [sleepTarget, setSleepTarget] = useState(8);

  const handleWaterChange = (delta) => {
    const next = waterTarget + delta;
    // Business Rule: Batas maksimal 3L/hari & tidak boleh <= 0
    if (next < 0.5) return;
    if (next > 3) {
      Alert.alert('Batas Aturan Sistem', 'Target konsumsi air maksimal 3 liter per hari.');
      return;
    }
    setWaterTarget(next);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={22} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Set Target</Text>
        </View>
        <Text style={styles.subtitle}>Sesuaikan target dengan kemampuanmu.</Text>

        {/* Card 1: Minum Air */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}><Droplet size={20} color={COLORS.primary} /></View>
            <View>
              <Text style={styles.habitName}>Minum air putih</Text>
              <Text style={styles.habitSub}>Target harian</Text>
            </View>
          </View>
          <View style={styles.controlRow}>
            <View style={styles.stepper}>
              <TouchableOpacity onPress={() => handleWaterChange(-0.5)} style={styles.stepBtn}>
                <Minus size={18} color={COLORS.primary} />
              </TouchableOpacity>
              <Text style={styles.stepValue}>{waterTarget}</Text>
              <TouchableOpacity onPress={() => handleWaterChange(0.5)} style={styles.stepBtn}>
                <Plus size={18} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
            <View style={styles.unitBox}>
              <Text style={styles.unitText}>liter / hari</Text>
              <ChevronDown size={16} color={COLORS.textMuted} />
            </View>
          </View>
          <Text style={styles.hint}>Rekomendasi 2 L · Batas target aplikasi 3 L</Text>
        </View>

        {/* Card 2: Jalan Kaki */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}><Footprints size={20} color={COLORS.primary} /></View>
            <View>
              <Text style={styles.habitName}>Jalan kaki</Text>
              <Text style={styles.habitSub}>Target harian</Text>
            </View>
          </View>
          <View style={styles.controlRow}>
            <View style={styles.stepper}>
              <TouchableOpacity onPress={() => setWalkTarget(Math.max(1000, walkTarget - 500))} style={styles.stepBtn}>
                <Minus size={18} color={COLORS.primary} />
              </TouchableOpacity>
              <Text style={styles.stepValue}>{walkTarget.toLocaleString('id-ID')}</Text>
              <TouchableOpacity onPress={() => setWalkTarget(walkTarget + 500)} style={styles.stepBtn}>
                <Plus size={18} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
            <View style={styles.unitBox}>
              <Text style={styles.unitText}>langkah / hari</Text>
              <ChevronDown size={16} color={COLORS.textMuted} />
            </View>
          </View>
          <Text style={styles.hint}>Rekomendasi 6.000 langkah per hari</Text>
        </View>

        {/* Card 3: Tidur Tepat Waktu */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}><Moon size={20} color={COLORS.primary} /></View>
            <View>
              <Text style={styles.habitName}>Tidur tepat waktu</Text>
              <Text style={styles.habitSub}>Target harian</Text>
            </View>
          </View>
          <View style={styles.controlRow}>
            <View style={styles.stepper}>
              <TouchableOpacity onPress={() => setSleepTarget(Math.max(4, sleepTarget - 1))} style={styles.stepBtn}>
                <Minus size={18} color={COLORS.primary} />
              </TouchableOpacity>
              <Text style={styles.stepValue}>{sleepTarget}</Text>
              <TouchableOpacity onPress={() => setSleepTarget(Math.min(12, sleepTarget + 1))} style={styles.stepBtn}>
                <Plus size={18} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
            <View style={styles.unitBox}>
              <Text style={styles.unitText}>jam / hari</Text>
              <ChevronDown size={16} color={COLORS.textMuted} />
            </View>
          </View>
          <Text style={styles.hint}>Rekomendasi durasi tidur 7–9 jam</Text>
        </View>

        {/* Tip Banner */}
        <View style={styles.tipBox}>
          <Info size={20} color={COLORS.primary} style={{ marginRight: 10 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.tipTitle}>Target yang realistis lebih mudah dijaga.</Text>
            <Text style={styles.tipSub}>Sesuaikan kebutuhan dan kondisi tubuhmu.</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.primaryBtnText}>Simpan Target</Text>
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
  subtitle: { fontSize: 13, color: COLORS.textMuted, marginBottom: 16 },
  card: {
    backgroundColor: COLORS.surface, borderRadius: 18, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: COLORS.border,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  iconBox: {
    width: 42, height: 42, borderRadius: 12, backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  habitName: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
  habitSub: { fontSize: 12, color: COLORS.textMuted },
  controlRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  stepper: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: COLORS.background, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10,
  },
  stepBtn: { padding: 4 },
  stepValue: { fontSize: 18, fontWeight: '800', color: COLORS.textDark },
  unitBox: {
    flex: 1.1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: COLORS.background, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10,
  },
  unitText: { fontSize: 13, fontWeight: '600', color: COLORS.textDark },
  hint: { fontSize: 11, color: COLORS.textMuted },
  tipBox: {
    backgroundColor: COLORS.primaryLight, borderRadius: 14, padding: 14,
    flexDirection: 'row', alignItems: 'center', marginVertical: 10,
  },
  tipTitle: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  tipSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 6 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});