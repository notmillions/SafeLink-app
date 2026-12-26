import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import type { RootStackParamList } from './types';

import { SplashScreen } from '../screens/SplashScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { ScanBraceletScreen } from '../screens/ScanBraceletScreen';
import { EmergencyCardScreen } from '../screens/EmergencyCardScreen';
import { PersonalSpaceScreen } from '../screens/PersonalSpaceScreen';
import { MedicalProtectedScreen } from '../screens/MedicalProtectedScreen';
import { ProLoginScreen } from '../screens/ProLoginScreen';
import { PrivacySettingsScreen } from '../screens/PrivacySettingsScreen';
import { AccessHistoryScreen } from '../screens/AccessHistoryScreen';
import { AICoachDashboardScreen } from '../screens/AICoachDashboardScreen';
import { AIChatScreen } from '../screens/AIChatScreen';
import { AICheckInScreen } from '../screens/AICheckInScreen';
import { AIRecommendationsScreen } from '../screens/AIRecommendationsScreen';
import { AIWeeklySummaryScreen } from '../screens/AIWeeklySummaryScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false, gestureEnabled: true }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="MainTabs" component={HomeScreen} />
        <Stack.Screen name="ScanBracelet" component={ScanBraceletScreen} />
        <Stack.Screen name="EmergencyCard" component={EmergencyCardScreen} />
        <Stack.Screen name="PersonalSpace" component={PersonalSpaceScreen} />
        <Stack.Screen name="MedicalProtected" component={MedicalProtectedScreen} />
        <Stack.Screen name="ProLogin" component={ProLoginScreen} />
        <Stack.Screen name="PrivacySettings" component={PrivacySettingsScreen} />
        <Stack.Screen name="AccessHistory" component={AccessHistoryScreen} />
        <Stack.Screen name="AICoachDashboard" component={AICoachDashboardScreen} />
        <Stack.Screen name="AIChat" component={AIChatScreen} />
        <Stack.Screen name="AICheckIn" component={AICheckInScreen} />
        <Stack.Screen name="AIRecommendations" component={AIRecommendationsScreen} />
        <Stack.Screen name="AIWeeklySummary" component={AIWeeklySummaryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
