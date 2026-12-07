import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { ChevronLeft, Droplet, Footprints, BookOpen, Moon, Check, Plus } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

export default function SelectHabitScreen({ navigation }) {
  const [list, setList] = useState([
    { id: '1', name: 'Minum air putih', desc: 'Hidrasi · Jaga tubuh tetap segar', selected: true, icon: 'water' },
    { id: '2', name: 'Jalan kaki', desc: 'Aktivitas · Bergerak lebih aktif', selected: true, icon: 'walk' },
    { id: '3', name: 'Baca buku', desc: 'Pengetahuan · Menambah wawasan', selected: false, icon: 'book' },
    { id: '4', name: 'Tidur tepat waktu', desc: 'Istirahat · Tidur lebih teratur', selected: true, icon: 'sleep' },
  ]);

  const toggleSelect = (id) => {
    setList(list.map(item => item.id === id ? { ...item, selected: !item.selected } : item));
  };

  const selectedCount = list.filter(i => i.selected).length;

  const renderIcon = (type) => {
    if (type === 'water') return <Droplet size={20} color={COLORS.primary} />;
    if (type === 'walk') return <Footprints size={20} color={COLORS.primary} />;
    if (type === 'sleep') return <Moon size={20} color={COLORS.primary} />;
    return <BookOpen size={20} color={COLORS.primary} />;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={22} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Select Habit</Text>
        </View>
        <Text style={styles.subtitle}>Pilih kebiasaan baru untuk rutinitasmu.</Text>

        {/* Info Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Mulai dari yang sederhana</Text>
          <View style={styles.bannerRow}>
            <Text style={styles.bannerDesc}>
              Pilih habit yang ingin kamu bangun.{'\n'}Kamu bisa mengubahnya kapan saja.
            </Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{selectedCount} dipilih</Text>
            </View>
          </View>
        </View>

        {/* Habit Options */}
        {list.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, item.selected && styles.cardSelected]}
            onPress={() => toggleSelect(item.id)}
          >
            <View style={styles.iconBox}>{renderIcon(item.icon)}</View>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardDesc}>{item.desc}</Text>
            </View>
            <View style={[styles.checkbox, item.selected && styles.checkboxActive]}>
              {item.selected && <Check size={14} color="#FFF" strokeWidth={3} />}
            </View>
          </TouchableOpacity>
        ))}

        {/* Add Custom Habit Button */}
        <TouchableOpacity style={styles.dashedBtn} onPress={() => navigation.navigate('SetTarget')}>
          <Plus size={18} color={COLORS.primary} />
          <Text style={styles.dashedBtnText}>Add Habit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('SetTarget')}>
          <Text style={styles.primaryBtnText}>Simpan Pilihan</Text>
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
  banner: { backgroundColor: COLORS.primarySoft, borderRadius: 18, padding: 18, marginBottom: 16 },
  bannerTitle: { fontSize: 16, fontWeight: '800', color: COLORS.textDark, marginBottom: 6 },
  bannerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  bannerDesc: { fontSize: 12, color: COLORS.primary, lineHeight: 18, flex: 1 },
  badge: { backgroundColor: COLORS.surface, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  badgeText: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  card: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, flexDirection: 'row',
    alignItems: 'center', marginBottom: 10, borderWidth: 1, borderColor: COLORS.border,
  },
  cardSelected: { borderColor: COLORS.primary, backgroundColor: '#F4F8FB' },
  iconBox: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
  cardDesc: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  checkbox: {
    width: 24, height: 24, borderRadius: 7, borderWidth: 1.5, borderColor: COLORS.textLight,
    justifyContent: 'center', alignItems: 'center',
  },
  checkboxActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  dashedBtn: {
    borderWidth: 1.5, borderStyle: 'dashed', borderColor: COLORS.primary, borderRadius: 14,
    paddingVertical: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    marginTop: 8, marginBottom: 16, backgroundColor: COLORS.surface,
  },
  dashedBtnText: { color: COLORS.primary, fontSize: 14, fontWeight: '700', marginLeft: 8 },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});