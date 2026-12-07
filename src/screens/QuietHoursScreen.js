import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Switch, Alert } from 'react-native';
import { ChevronLeft, Moon, Clock, Calendar, BellOff } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

export default function QuietHoursScreen({ navigation }) {
  const [quietEnabled, setQuietEnabled] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={22} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Quiet Hours</Text>
        </View>
        <Text style={styles.subtitle}>Waktu istirahatmu juga penting.</Text>

        {/* Hero Card */}
        <View style={styles.heroCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroTitle}>Tidur tenang,{'\n'}bangun lebih segar.</Text>
            <Text style={styles.heroSub}>Beri ruang untuk tubuhmu pulih.</Text>
          </View>
          <View style={styles.moonCircle}>
            <Moon size={30} color={COLORS.primary} />
          </View>
        </View>

        {/* Switch Card */}
        <View style={styles.card}>
          <View>
            <Text style={styles.cardTitle}>Aktifkan Jam Tenang</Text>
            <Text style={styles.cardSub}>Heningkan pengingat saat istirahat</Text>
          </View>
          <Switch
            value={quietEnabled}
            onValueChange={setQuietEnabled}
            trackColor={{ false: '#CBD5E1', true: COLORS.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* Time Inputs */}
        <View style={styles.timeCard}>
          <View style={styles.timeCols}>
            <View style={{ flex: 1 }}>
              <Text style={styles.timeLabel}>Waktu mulai</Text>
              <View style={styles.timeBox}>
                <Text style={styles.timeVal}>23:00</Text>
                <Clock size={18} color={COLORS.textMuted} />
              </View>
            </View>
            <View style={{ width: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.timeLabel}>Waktu selesai</Text>
              <View style={styles.timeBox}>
                <Text style={styles.timeVal}>06:00</Text>
                <Clock size={18} color={COLORS.textMuted} />
              </View>
            </View>
          </View>
          <Text style={styles.timeHint}>Berakhir pukul 06:00 keesokan hari</Text>
        </View>

        {/* Duration Card */}
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Calendar size={20} color={COLORS.primary} style={{ marginRight: 10 }} />
            <Text style={styles.cardTitle}>Setiap hari</Text>
          </View>
          <View style={styles.pillBadge}>
            <Text style={styles.pillText}>7 jam istirahat</Text>
          </View>
        </View>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <BellOff size={20} color={COLORS.primary} style={{ marginRight: 12, marginTop: 2 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.infoTitle}>Pengingat akan dijeda</Text>
            <Text style={styles.infoDesc}>
              Tidak ada notifikasi habit selama Jam Tenang. Pengingat aktif kembali setelah pukul 06:00.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => {
            Alert.alert('Tersimpan', 'Pengaturan Quiet Hours (23:00–06:00) diperbarui.');
            navigation.goBack();
          }}
        >
          <Text style={styles.primaryBtnText}>Simpan Pengaturan</Text>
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
  heroCard: {
    backgroundColor: COLORS.primarySoft, borderRadius: 20, padding: 20,
    flexDirection: 'row', alignItems: 'center', marginBottom: 14,
  },
  heroTitle: { fontSize: 18, fontWeight: '800', color: COLORS.textDark, lineHeight: 24 },
  heroSub: { fontSize: 12, color: COLORS.primary, marginTop: 8 },
  moonCircle: {
    width: 68, height: 68, borderRadius: 34, backgroundColor: COLORS.surface,
    justifyContent: 'center', alignItems: 'center',
  },
  card: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 16, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, borderWidth: 1, borderColor: COLORS.border,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
  cardSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  timeCard: {
    backgroundColor: COLORS.surface, borderRadius: 18, padding: 16,
    borderWidth: 1, borderColor: COLORS.border, marginBottom: 14,
  },
  timeCols: { flexDirection: 'row', marginBottom: 10 },
  timeLabel: { fontSize: 12, color: COLORS.textMuted, marginBottom: 6 },
  timeBox: {
    backgroundColor: COLORS.background, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 14,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  timeVal: { fontSize: 20, fontWeight: '800', color: COLORS.textDark },
  timeHint: { fontSize: 11, color: COLORS.textMuted },
  pillBadge: { backgroundColor: COLORS.primaryLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  pillText: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  infoBanner: {
    backgroundColor: COLORS.primaryLight, borderRadius: 16, padding: 16,
    flexDirection: 'row', marginBottom: 18,
  },
  infoTitle: { fontSize: 13, fontWeight: '700', color: COLORS.primary, marginBottom: 4 },
  infoDesc: { fontSize: 12, color: COLORS.primary, lineHeight: 18 },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});