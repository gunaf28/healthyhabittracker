import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { ChevronRight, X } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

export default function ChallengeScreen() {
  const [joinedHydration, setJoinedHydration] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('');

  const [myChallenges, setMyChallenges] = useState([
    {
      id: '1',
      title: 'Langkah Bareng',
      subtitle: 'Jalan sehat setiap hari · Oleh Komunitas Sehat',
      spec: '6.000 langkah / hari · 7 hari · 86 peserta',
      dateRange: '15–21 Nov 2026',
      progressText: '6 / 7 hari · 86%',
      percent: 86,
    },
  ]);

  const leaderboard = [
    { rank: 1, name: 'Rani Pratama', score: '7 / 7' },
    { rank: 2, name: 'Bima Saputra', score: '7 / 7' },
    { rank: 3, name: 'Alya Putri · Kamu', score: '6 / 7', isMe: true },
  ];

  const handleCreateChallenge = () => {
    if (!newTitle.trim() || !newTarget.trim()) {
      Alert.alert('Input Belum Lengkap', 'Isi nama challenge dan target hariannya terlebih dahulu.');
      return;
    }

    const created = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      subtitle: 'Challenge komunitas · Oleh Kamu',
      spec: `${newTarget.trim()} · 7 hari · 1 peserta`,
      dateRange: '22–28 Nov 2026',
      progressText: '0 / 7 hari · 0%',
      percent: 0,
    };

    setMyChallenges([created, ...myChallenges]);
    setNewTitle('');
    setNewTarget('');
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <Text style={styles.pageTitle}>Challenge</Text>
        <Text style={styles.subtitle}>Lebih semangat sehat bersama.</Text>

        {/* Tombol Create Challenge */}
        <TouchableOpacity style={styles.createBtn} onPress={() => setModalVisible(true)}>
          <Text style={styles.createBtnText}>+ Create Challenge</Text>
        </TouchableOpacity>

        {/* Explore Challenges */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Explore Challenges</Text>
          <Text style={styles.sectionLink}>Untukmu</Text>
        </View>

        <View style={styles.exploreCard}>
          <Text style={styles.challengeTitle}>7 Hari Hidrasi</Text>
          <Text style={styles.challengeBlueDesc}>Bangun kebiasaan minum air bersama.</Text>
          <Text style={styles.challengeMeta}>
            Oleh Nara Fit · {joinedHydration ? 129 : 128} peserta
          </Text>
          <Text style={styles.challengeSpec}>2 L / hari · 7 hari · 22–28 Nov 2026</Text>
          <Text style={styles.challengeStatus}>
            Progres kamu: 0 / 7 hari · {joinedHydration ? 'Sudah bergabung' : 'Belum bergabung'}
          </Text>

          <TouchableOpacity
            style={[styles.joinBtn, joinedHydration && styles.joinedStateBtn]}
            onPress={() => setJoinedHydration(!joinedHydration)}
          >
            <Text style={styles.joinBtnText}>
              {joinedHydration ? 'Sudah Bergabung ✓' : 'Join Challenge'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* My Challenges */}
        <Text style={[styles.sectionTitle, { marginBottom: 10 }]}>My Challenges</Text>
        {myChallenges.map((item) => (
          <View key={item.id} style={styles.myCard}>
            <View style={styles.myTop}>
              <Text style={styles.challengeTitle}>{item.title}</Text>
              <View style={styles.joinedBadge}>
                <Text style={styles.joinedBadgeText}>Bergabung</Text>
              </View>
            </View>
            <Text style={styles.challengeMeta}>{item.subtitle}</Text>
            <Text style={styles.challengeSpec}>{item.spec}</Text>

            <View style={styles.progressFooter}>
              <Text style={styles.challengeMeta}>{item.dateRange}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.pctText}>{item.progressText}</Text>
                <ChevronRight size={14} color={COLORS.primary} />
              </View>
            </View>

            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: `${item.percent}%` }]} />
            </View>
          </View>
        ))}

        {/* Leaderboard */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Leaderboard</Text>
          <Text style={styles.sectionLink}>Langkah Bareng</Text>
        </View>

        <View style={styles.lbCard}>
          <View style={styles.lbHeader}>
            <Text style={styles.lbColTitle}>PERINGKAT</Text>
            <Text style={styles.lbColTitle}>HARI SELESAI</Text>
          </View>

          {leaderboard.map((row) => (
            <View key={row.rank} style={[styles.lbRow, row.isMe && styles.lbRowMe]}>
              <Text style={styles.lbRank}>{row.rank}</Text>
              <Text style={[styles.lbName, row.isMe && { fontWeight: '800' }]}>{row.name}</Text>
              <Text style={styles.lbScore}>{row.score}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Modal Tambah Challenge */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Buat Challenge Baru</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={20} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Nama Challenge</Text>
            <TextInput
              style={styles.input}
              placeholder="Contoh: 7 Hari Baca Buku"
              placeholderTextColor={COLORS.textLight}
              value={newTitle}
              onChangeText={setNewTitle}
            />

            <Text style={styles.inputLabel}>Target Harian</Text>
            <TextInput
              style={styles.input}
              placeholder="Contoh: 15 halaman / hari"
              placeholderTextColor={COLORS.textLight}
              value={newTarget}
              onChangeText={setNewTarget}
            />

            <TouchableOpacity style={styles.modalSaveBtn} onPress={handleCreateChallenge}>
              <Text style={styles.joinBtnText}>Simpan Challenge</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 32 },
  pageTitle: { fontSize: 26, fontWeight: '800', color: COLORS.textDark },
  subtitle: { fontSize: 13, color: COLORS.textMuted, marginTop: 4, marginBottom: 18 },
  createBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 22,
  },
  createBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.textDark },
  sectionLink: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
  exploreCard: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: 20,
    padding: 18,
    marginBottom: 22,
  },
  challengeTitle: { fontSize: 16, fontWeight: '800', color: COLORS.textDark },
  challengeBlueDesc: { fontSize: 12, color: COLORS.primary, marginTop: 4 },
  challengeMeta: { fontSize: 11, color: COLORS.textMuted, marginTop: 4 },
  challengeSpec: { fontSize: 12, fontWeight: '600', color: COLORS.textDark, marginTop: 6 },
  challengeStatus: { fontSize: 11, color: COLORS.primary, marginTop: 6, marginBottom: 14 },
  joinBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  joinedStateBtn: { backgroundColor: '#2B5075' },
  joinBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  myCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  myTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  joinedBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  joinedBadgeText: { fontSize: 11, fontWeight: '700', color: COLORS.primary },
  progressFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 8,
  },
  pctText: { fontSize: 12, fontWeight: '700', color: COLORS.primary, marginRight: 2 },
  barBg: { height: 6, backgroundColor: COLORS.primaryLight, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 3 },
  lbCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  lbHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  lbColTitle: { fontSize: 10, fontWeight: '700', color: COLORS.textMuted },
  lbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 4,
  },
  lbRowMe: { backgroundColor: COLORS.primaryLight },
  lbRank: { width: 24, fontSize: 13, fontWeight: '700', color: COLORS.primary },
  lbName: { flex: 1, fontSize: 13, color: COLORS.textDark },
  lbScore: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  modalBox: { backgroundColor: COLORS.surface, borderRadius: 20, padding: 20 },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: { fontSize: 17, fontWeight: '800', color: COLORS.textDark },
  inputLabel: { fontSize: 12, fontWeight: '600', color: COLORS.textDark, marginTop: 10, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 13,
    color: COLORS.textDark,
  },
  modalSaveBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 18,
  },
});