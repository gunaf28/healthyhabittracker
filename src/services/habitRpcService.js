import { supabase } from '../lib/supabase';

/**
 * Helper umum pemanggilan RPC di schema `public`.
 * Melempar error jika panggilan gagal atau mengembalikan objek hasil RPC.
 */
async function callRpc(fnName, params = {}) {
  const { data, error } = await supabase.rpc(fnName, params);
  if (error) {
    throw error;
  }
  return data;
}

// 1. Orkestrasi utama: validasi + catat progres + hitung streak + audit log
export function submitProgressAndUpdate({
  p_user_id,
  p_habit_id,
  p_value,
  p_logged_date,
  p_is_quick_log = false,
  p_idempotency_key = null,
}) {
  return callRpc('submit_progress_and_update', {
    p_user_id,
    p_habit_id,
    p_value,
    p_logged_date,
    p_is_quick_log,
    p_idempotency_key,
  });
}

// 2. Analitik deret progres harian untuk grafik & ringkasan statistik
export function getHabitProgressAnalytics({
  p_user_id,
  p_habit_id,
  p_start_date,
  p_end_date,
}) {
  return callRpc('get_habit_progress_analytics', {
    p_user_id,
    p_habit_id,
    p_start_date,
    p_end_date,
  });
}

// 3. Validasi awal nilai input progres terhadap aturan bisnis
export function validateProgressInput({
  p_habit_id,
  p_input_value,
  p_current_daily_value = 0,
}) {
  return callRpc('validate_progress_input', {
    p_habit_id,
    p_input_value,
    p_current_daily_value,
  });
}

// 4. Mencatat / mengakumulasi log progres harian saja
export function logHabitProgress({
  p_user_id,
  p_habit_id,
  p_value,
  p_logged_date,
  p_is_quick_log = false,
  p_idempotency_key = null,
}) {
  return callRpc('log_habit_progress', {
    p_user_id,
    p_habit_id,
    p_value,
    p_logged_date,
    p_is_quick_log,
    p_idempotency_key,
  });
}

// 5. Menghitung ulang current_streak & longest_streak habit
export function recalculateHabitStreak({ p_habit_id, p_target_date }) {
  return callRpc('recalculate_habit_streak', {
    p_habit_id,
    p_target_date,
  });
}

// 6. Mencatat jejak aktivitas ke activity_logs
export function writeActivityLog({
  p_user_id,
  p_action,
  p_status = 'success',
  p_detail = null,
}) {
  return callRpc('write_activity_log', {
    p_user_id,
    p_action,
    p_status,
    p_detail,
  });
}

// 7. Mengecek apakah waktu tertentu masuk jadwal tidur atau jam tenang global
export function isQuietHours({ p_user_id, p_check_time }) {
  return callRpc('is_quiet_hours', {
    p_user_id,
    p_check_time,
  });
}

// 8. Mencatat riwayat notifikasi pengingat (otomatis "held" saat quiet hours)
export function recordNotificationEvent({
  p_user_id,
  p_habit_id,
  p_message,
  p_check_time,
}) {
  return callRpc('record_notification_event', {
    p_user_id,
    p_habit_id,
    p_message,
    p_check_time,
  });
}

// 9. Admin: memperbarui konfigurasi aturan bisnis
export function updateBusinessRuleConfig({
  p_admin_user_id,
  p_rule_id,
  p_max_daily_input = null,
  p_global_quiet_start = null,
  p_global_quiet_end = null,
  p_is_active = true,
}) {
  return callRpc('update_business_rule_config', {
    p_admin_user_id,
    p_rule_id,
    p_max_daily_input,
    p_global_quiet_start,
    p_global_quiet_end,
    p_is_active,
  });
}

// 10. Admin: koreksi manual streak habit + audit log
export function adminAdjustHabitStreak({
  p_admin_user_id,
  p_habit_id,
  p_new_current_streak,
  p_new_longest_streak = null,
  p_reason,
}) {
  return callRpc('admin_adjust_habit_streak', {
    p_admin_user_id,
    p_habit_id,
    p_new_current_streak,
    p_new_longest_streak,
    p_reason,
  });
}