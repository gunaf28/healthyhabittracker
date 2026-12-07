import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, CalendarCheck2, BarChart2, User } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import SelectHabitScreen from '../screens/SelectHabitScreen';
import SetTargetScreen from '../screens/SetTargetScreen';
import QuickLogScreen from '../screens/QuickLogScreen';
import DayStreakScreen from '../screens/DayStreakScreen';
import ReportsScreen from '../screens/ReportsScreen';
import ReminderScreen from '../screens/ReminderScreen';
import QuietHoursScreen from '../screens/QuietHoursScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ChallengeScreen from '../screens/ChallengeScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle: {
          height: 68,
          paddingBottom: 10,
          paddingTop: 8,
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color, focused }) => {
          let IconComp = Home;
          if (route.name === 'Habits') IconComp = CalendarCheck2;
          if (route.name === 'Reports') IconComp = BarChart2;
          if (route.name === 'Profile') IconComp = User;

          return (
            <View style={[styles.tabPill, focused && styles.tabPillActive]}>
              <IconComp size={20} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Habits" component={SelectHabitScreen} />
      <Tab.Screen name="Reports" component={ReportsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="SetTarget" component={SetTargetScreen} />
      <Stack.Screen name="QuickLog" component={QuickLogScreen} />
      <Stack.Screen name="DayStreak" component={DayStreakScreen} />
      <Stack.Screen name="Reminder" component={ReminderScreen} />
      <Stack.Screen name="QuietHours" component={QuietHoursScreen} />
      <Stack.Screen name="Challenge" component={ChallengeScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabPill: { paddingHorizontal: 16, paddingVertical: 4, borderRadius: 12 },
  tabPillActive: { backgroundColor: COLORS.primaryLight },
});