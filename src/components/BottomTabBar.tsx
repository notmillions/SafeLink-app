import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing } from '../theme';

type TabKey = 'home' | 'emergency' | 'space' | 'coach';

interface BottomTabBarProps {
  activeTab: TabKey;
}

const tabs: { key: TabKey; label: string; icon: string; iconActive: string }[] = [
  { key: 'home', label: 'Home', icon: 'home-outline', iconActive: 'home' },
  { key: 'emergency', label: 'Emergency', icon: 'warning-outline', iconActive: 'warning' },
  { key: 'space', label: 'Space', icon: 'person-outline', iconActive: 'person' },
  { key: 'coach', label: 'Coach', icon: 'sparkles-outline', iconActive: 'sparkles' },
];

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ activeTab }) => {
  const navigation = useNavigation<any>();

  const handlePress = (key: TabKey) => {
    switch (key) {
      case 'home': navigation.navigate('Home'); break;
      case 'emergency': navigation.navigate('EmergencyCard'); break;
      case 'space': navigation.navigate('PersonalSpace'); break;
      case 'coach': navigation.navigate('AICoachDashboard'); break;
    }
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tab}
            onPress={() => handlePress(tab.key)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={(isActive ? tab.iconActive : tab.icon) as any}
              size={22}
              color={isActive ? Colors.primary : Colors.textMuted}
            />
            <Text style={[styles.label, { color: isActive ? Colors.primary : Colors.textMuted, fontWeight: isActive ? '600' : '400' }]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingBottom: Spacing.sm,
    paddingTop: Spacing.sm,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 4,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
  },
});
