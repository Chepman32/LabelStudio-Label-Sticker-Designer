// Main Tab Navigator

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from './types';
import { useThemeStore } from '../stores/themeStore';

// Screens
import LibraryScreen from '../screens/LibraryScreen';
import TemplatesScreen from '../screens/TemplatesScreen';
import ExportScreen from '../screens/ExportScreen';

// Tab bar icon component (simplified for now)
import { View, Text, StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TabIcon = ({ name, focused }: { name: string; focused: boolean }) => {
  const theme = useThemeStore((state) => state.theme);

  return (
    <View style={styles.iconContainer}>
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: focused ? theme.colors.primary : 'transparent',
          },
        ]}
      />
      <Text
        style={[
          styles.iconText,
          {
            color: focused ? theme.colors.text : theme.colors.textSecondary,
            fontWeight: focused ? '600' : '400',
          },
        ]}>
        {name}
      </Text>
    </View>
  );
};

const MainNavigator = () => {
  const theme = useThemeStore((state) => state.theme);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: 88,
          paddingTop: 8,
          paddingBottom: 34,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
      }}>
      <Tab.Screen
        name="Library"
        component={LibraryScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="Library" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Templates"
        component={TemplatesScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="Templates" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Export"
        component={ExportScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="Export" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginBottom: 4,
  },
  iconText: {
    fontSize: 11,
  },
});

export default MainNavigator;
