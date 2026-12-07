import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView
} from 'react-native';
import { HeartPulse, Eye, EyeOff } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.inner}>
        <View style={styles.headerRow}>
          <View style={styles.logoBoxSmall}>
            <HeartPulse color="#FFFFFF" size={24} />
          </View>
          <Text style={styles.brandName}>Healthy Habit Tracker</Text>
        </View>

        <Text style={styles.title}>Mulai kebiasaan baikmu!</Text>
        <Text style={styles.subtitle}>Buat akun dan tumbuh lebih sehat, setiap hari.</Text>

        <Text style={styles.label}>Nama lengkap</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan nama lengkap"
          placeholderTextColor={COLORS.textLight}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="nama@email.com"
          placeholderTextColor={COLORS.textLight}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordBox}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Buat password"
            placeholderTextColor={COLORS.textLight}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
          />
          <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.eyeBtn}>
            {showPass ? <EyeOff size={20} color={COLORS.textMuted} /> : <Eye size={20} color={COLORS.textMuted} />}
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Konfirmasi password</Text>
        <View style={styles.passwordBox}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Ulangi password"
            placeholderTextColor={COLORS.textLight}
            value={confirmPass}
            onChangeText={setConfirmPass}
            secureTextEntry={!showConfirm}
          />
          <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)} style={styles.eyeBtn}>
            {showConfirm ? <EyeOff size={20} color={COLORS.textMuted} /> : <Eye size={20} color={COLORS.textMuted} />}
          </TouchableOpacity>
        </View>

        <Text style={styles.termsText}>
          Dengan mendaftar, kamu menyetujui{' '}
          <Text style={styles.termsLink}>Syarat Layanan dan Kebijakan Privasi.</Text>
        </Text>

        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.replace('MainTabs')}>
          <Text style={styles.primaryBtnText}>Daftar</Text>
        </TouchableOpacity>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Sudah punya akun? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.linkText}>Masuk</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  inner: { padding: 24, paddingTop: 32 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  logoBoxSmall: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  brandName: { fontSize: 18, fontWeight: '800', color: COLORS.textDark },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.textDark },
  subtitle: { fontSize: 13, color: COLORS.textMuted, marginTop: 4, marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.textDark, marginTop: 12, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 14, paddingHorizontal: 16, paddingVertical: 13, fontSize: 14, color: COLORS.textDark,
  },
  passwordBox: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface,
    borderWidth: 1, borderColor: COLORS.border, borderRadius: 14,
  },
  passwordInput: { flex: 1, paddingHorizontal: 16, paddingVertical: 13, fontSize: 14, color: COLORS.textDark },
  eyeBtn: { paddingHorizontal: 14 },
  termsText: { fontSize: 11, color: COLORS.textMuted, marginTop: 18, marginBottom: 18, lineHeight: 16 },
  termsLink: { color: COLORS.primary, fontWeight: '600' },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  footerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 18 },
  footerText: { fontSize: 13, color: COLORS.textMuted },
  linkText: { fontSize: 13, color: COLORS.primary, fontWeight: '700' },
});