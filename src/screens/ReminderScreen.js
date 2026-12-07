import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Switch, Alert } from 'react-native';
import { ChevronLeft, Droplet, ChevronDown, Clock, Moon, BookOpen } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

export default function ReminderScreen({ navigation }) {
  const [globalNotif, setGlobalNotif] = useState(true);
  const [sleepNotif, setSleepNotif] = useState(true);
  const [bookNotif, setBookNotif] = useState(false);

  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={22} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Reminder</Text>
        </View>
        <Text style={styles.subtitle}>Pengingat kecil, perubahan yang berarti.</Text>

        {/* Master Toggle */}
        <View style={styles.toggleCard}>
          <View>
            <Text style={styles.cardTitle}>Aktifkan notifikasi</Text>
            <Text style={styles.cardSub}>Pengingat habit sesuai jadwalmu</Text>
          </View>
          <Switch
            value={globalNotif}
            onValueChange={setGlobalNotif}
            trackColor={{ false: '#CBD5E1', true: COLORS.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* Main Time Picker Card */}
        <View style={styles.pickerCard}>
          <View style={styles.pickerHeader}>
            <Droplet size={20} color={COLORS.primary} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.cardTitle}>Drink Water</Text>
              <Text style={styles.cardSub}>Pilih kebiasaan</Text>
            </View>
            <ChevronDown size={20} color={COLORS.textMuted} />
          </View>

          <View style={styles.timeDisplay}>
            <Clock size={22} color={COLORS.primary} />
            <Text style={styles.bigTime}>08 : 00</Text>
          </View>

          <Text style={styles.dayLabel}>Waktu pengingat</Text>
          <View style={styles.daysRow}>
            {days.map((d) => (
              <View key={d} style={styles.dayChip}>
                <Text style={styles.dayChipText}>{d}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.scheduleSummary}>Setiap hari · Pukul 08:00</Text>
        </View>

        {/* Jadwal Pengingat List */}
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Jadwal pengingat</Text>
          <TouchableOpacity>
            <Text style={styles.addText}>+ Tambah</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.scheduleItem}>
          <View style={styles.itemIcon}><Moon size={20} color={COLORS.primary} /></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Tidur tepat waktu</Text>
            <Text style={styles.cardSub}>22:30 · Setiap hari</Text>
          </View>
          <Switch
            value={sleepNotif}
            onValueChange={setSleepNotif}
            trackColor={{ false: '#CBD5E1', true: COLORS.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View style={styles.scheduleItem}>
          <View style={styles.itemIcon}><BookOpen size={20} color={COLORS.primary} /></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Baca buku</Text>
            <Text style={styles.cardSub}>21:00 · Setiap hari</Text>
          </View>
          <Switch
            value={bookNotif}
            onValueChange={setBookNotif}
            trackColor={{ false: '#CBD5E1', true: COLORS.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => {
            Alert.alert('Berhasil', 'Jadwal pengingat berhasil disimpan.');
            navigation.goBack();
          }}
        >
          <Text style={styles.primaryBtnText}>Simpan Pengingat</Text>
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
  toggleCard: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 16, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, borderWidth: 1, borderColor: COLORS.border,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
  cardSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  pickerCard: { backgroundColor: COLORS.primaryLight, borderRadius: 20, padding: 16, marginBottom: 20 },
  pickerHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  timeDisplay: {
    backgroundColor: COLORS.surface, borderRadius: 16, paddingVertical: 18, paddingHorizontal: 20,
    flexDirection: 'row', alignItems: 'center', marginBottom: 14,
  },
  bigTime: { fontSize: 28, fontWeight: '800', color: COLORS.textDark, flex: 1, textAlign: 'center', marginRight: 22 },
  dayLabel: { fontSize: 12, color: COLORS.textMuted, marginBottom: 8 },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  dayChip: {
    backgroundColor: '#E1ECF5', paddingVertical: 8, paddingHorizontal: 10, borderRadius: 10,
  },
  dayChipText: { fontSize: 11, fontWeight: '700', color: COLORS.primary },
  scheduleSummary: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.textDark },
  addText: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  scheduleItem: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, flexDirection: 'row',
    alignItems: 'center', marginBottom: 10, borderWidth: 1, borderColor: COLORS.border,
  },
  itemIcon: {
    width: 42, height: 42, borderRadius: 12, backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 12 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});