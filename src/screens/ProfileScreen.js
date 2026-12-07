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
} from 'react-native';
import {
  HeartPulse,
  Flame,
  CheckCircle2,
  Bell,
  Moon,
  Target,
  Globe,
  ChevronRight,
  LogOut,
  X,
} from 'lucide-react-native';
import { COLORS } from '../theme/colors';

export default function ProfileScreen({ navigation }) {
  const [userName, setUserName] = useState('Nama');
  const [userEmail, setUserEmail] = useState('nama@email.com');
  const [editModal, setEditModal] = useState(false);
  const [draftName, setDraftName] = useState(userName);
  const [draftEmail, setDraftEmail] = useState(userEmail);

  const openEdit = () => {
    setDraftName(userName);
    setDraftEmail(userEmail);
    setEditModal(true);
  };

  const saveProfile = () => {
    if (draftName.trim()) setUserName(draftName.trim());
    if (draftEmail.trim()) setUserEmail(draftEmail.trim());
    setEditModal(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <Text style={styles.pageTitle}>Profile</Text>
        <Text style={styles.subtitle}>Kelola akun dan preferensimu.</Text>

        {/* User Info Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.avatarBox}>
              <HeartPulse size={28} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.userName}>{userName}</Text>
              <Text style={styles.userEmail}>{userEmail}</Text>
            </View>
          </View>
          <View style={styles.profileBottom}>
            <Text style={styles.joinDate}>Bergabung 15 Nov 2026</Text>
            <TouchableOpacity style={styles.editBtn} onPress={openEdit}>
              <Text style={styles.editBtnText}>Edit profil</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stat Row */}
        <View style={styles.statRow}>
          <View style={styles.statCard}>
            <Flame size={22} color={COLORS.amberAccent} style={{ marginRight: 10 }} />
            <View>
              <Text style={styles.statVal}>7 hari</Text>
              <Text style={styles.statSub}>Daily streak</Text>
            </View>
          </View>

          <View style={styles.statCard}>
            <CheckCircle2 size={22} color={COLORS.primary} style={{ marginRight: 10 }} />
            <View>
              <Text style={styles.statVal}>20 habit</Text>
              <Text style={styles.statSub}>Selesai minggu ini</Text>
            </View>
          </View>
        </View>

        {/* Menu Pengaturan */}
        <Text style={styles.sectionTitle}>Pengaturan</Text>
        <View style={styles.menuCard}>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Reminder')}>
            <Bell size={20} color={COLORS.primary} />
            <Text style={styles.menuLabel}>Reminder</Text>
            <Text style={styles.menuMeta}>2 aktif</Text>
            <ChevronRight size={18} color={COLORS.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('QuietHours')}>
            <Moon size={20} color={COLORS.primary} />
            <Text style={styles.menuLabel}>Quiet Hours</Text>
            <Text style={styles.menuMeta}>23:00–06:00</Text>
            <ChevronRight size={18} color={COLORS.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('SetTarget')}>
            <Target size={20} color={COLORS.primary} />
            <Text style={styles.menuLabel}>Target harian</Text>
            <Text style={styles.menuMeta}>4 habit</Text>
            <ChevronRight size={18} color={COLORS.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, { borderBottomWidth: 0 }]}
            onPress={() => navigation.navigate('DayStreak')}
          >
            <Globe size={20} color={COLORS.primary} />
            <Text style={styles.menuLabel}>Riwayat</Text>
            <ChevronRight size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.versionCard}>
          <Text style={styles.versionTitle}>Healthy Habit Tracker</Text>
          <Text style={styles.versionSub}>Aplikasi Pengingat & Pelacak Kebiasaan Sehat</Text>
          <Text style={styles.versionNum}>Versi 1.0.0</Text>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.replace('Login')}>
          <LogOut size={18} color={COLORS.primary} style={{ marginRight: 8 }} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modal Edit Profil */}
      <Modal visible={editModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profil</Text>
              <TouchableOpacity onPress={() => setEditModal(false)}>
                <X size={20} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Nama Lengkap</Text>
            <TextInput
              style={styles.input}
              value={draftName}
              onChangeText={setDraftName}
              placeholder="Masukkan nama"
            />

            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={styles.input}
              value={draftEmail}
              onChangeText={setDraftEmail}
              placeholder="nama@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
              <Text style={styles.saveBtnText}>Simpan Perubahan</Text>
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
  profileCard: {
    backgroundColor: '#F1F6FA',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
  },
  profileTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  avatarBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  userName: { fontSize: 18, fontWeight: '800', color: COLORS.textDark },
  userEmail: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  profileBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  joinDate: { fontSize: 12, color: COLORS.textMuted },
  editBtn: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  editBtnText: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  statRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statVal: { fontSize: 16, fontWeight: '800', color: COLORS.textDark },
  statSub: { fontSize: 11, color: COLORS.textMuted },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.textDark, marginBottom: 10 },
  menuCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuLabel: { flex: 1, fontSize: 14, fontWeight: '600', color: COLORS.textDark, marginLeft: 12 },
  menuMeta: { fontSize: 12, color: COLORS.textMuted, marginRight: 6 },
  versionCard: { backgroundColor: COLORS.primaryLight, borderRadius: 16, padding: 16, marginBottom: 14 },
  versionTitle: { fontSize: 14, fontWeight: '800', color: COLORS.primary },
  versionSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  versionNum: { fontSize: 11, color: COLORS.textMuted, marginTop: 4 },
  logoutBtn: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  logoutText: { fontSize: 14, fontWeight: '700', color: COLORS.primary },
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
  saveBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 18,
  },
  saveBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
});