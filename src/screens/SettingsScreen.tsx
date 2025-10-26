// Settings Screen

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useThemeStore } from '../stores/themeStore';
import { usePreferencesStore } from '../stores/preferencesStore';
import { usePurchaseStore } from '../stores/purchaseStore';
import { Card } from '../components/base/Card';
import { Button } from '../components/base/Button';

export const SettingsScreen = () => {
  const navigation = useNavigation();
  const theme = useThemeStore((state) => state.theme);
  const isDark = useThemeStore((state) => state.isDark);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const preferences = usePreferencesStore();
  const isPro = usePurchaseStore((state) => state.isPro);

  const renderSettingRow = (
    title: string,
    value: string | boolean,
    onPress?: () => void,
    isSwitch = false
  ) => (
    <TouchableOpacity
      onPress={onPress}
      disabled={isSwitch}
      style={[
        styles.settingRow,
        {
          borderBottomColor: theme.colors.border,
        },
      ]}>
      <Text
        style={[
          styles.settingTitle,
          {
            color: theme.colors.text,
            fontFamily: theme.typography.fonts.regular,
          },
        ]}>
        {title}
      </Text>
      {isSwitch ? (
        <Switch
          value={value as boolean}
          onValueChange={onPress}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
          thumbColor="#FFFFFF"
        />
      ) : (
        <Text
          style={[
            styles.settingValue,
            {
              color: theme.colors.textSecondary,
              fontFamily: theme.typography.fonts.regular,
            },
          ]}>
          {value}
        </Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View
        style={[
          styles.header,
          {
            backgroundColor: theme.colors.surfaceElevated,
            borderBottomColor: theme.colors.border,
          },
        ]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={{ color: theme.colors.primary, fontSize: 17 }}>← Back</Text>
        </TouchableOpacity>
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.text,
              fontFamily: theme.typography.fonts.semibold,
            },
          ]}>
          Settings
        </Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Pro Status */}
        {!isPro && (
          <Card style={styles.proCard}>
            <View style={styles.proContent}>
              <Text
                style={[
                  styles.proTitle,
                  {
                    color: theme.colors.text,
                    fontFamily: theme.typography.fonts.bold,
                  },
                ]}>
                Upgrade to Pro
              </Text>
              <Text
                style={[
                  styles.proDescription,
                  {
                    color: theme.colors.textSecondary,
                    fontFamily: theme.typography.fonts.regular,
                  },
                ]}>
                Unlock unlimited exports, high-res output, and all premium templates
              </Text>
            </View>
            <Button title="Get Pro" onPress={() => {}} variant="primary" size="md" />
          </Card>
        )}

        {/* Appearance */}
        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              {
                color: theme.colors.textSecondary,
                fontFamily: theme.typography.fonts.medium,
              },
            ]}>
            APPEARANCE
          </Text>
          <Card style={styles.settingsCard}>
            {renderSettingRow('Dark Mode', isDark, toggleTheme, true)}
          </Card>
        </View>

        {/* Editor */}
        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              {
                color: theme.colors.textSecondary,
                fontFamily: theme.typography.fonts.medium,
              },
            ]}>
            EDITOR
          </Text>
          <Card style={styles.settingsCard}>
            {renderSettingRow('Units', preferences.units.toUpperCase())}
            {renderSettingRow(
              'Show Grid',
              preferences.gridEnabled,
              () => preferences.updatePreferences({ gridEnabled: !preferences.gridEnabled }),
              true
            )}
            {renderSettingRow(
              'Snap to Grid',
              preferences.snapToGrid,
              () => preferences.updatePreferences({ snapToGrid: !preferences.snapToGrid }),
              true
            )}
            {renderSettingRow(
              'Auto Save',
              preferences.autoSave,
              () => preferences.updatePreferences({ autoSave: !preferences.autoSave }),
              true
            )}
          </Card>
        </View>

        {/* Export */}
        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              {
                color: theme.colors.textSecondary,
                fontFamily: theme.typography.fonts.medium,
              },
            ]}>
            EXPORT
          </Text>
          <Card style={styles.settingsCard}>
            {renderSettingRow(
              'Default Quality',
              preferences.exportQuality.charAt(0).toUpperCase() +
                preferences.exportQuality.slice(1)
            )}
          </Card>
        </View>

        {/* Other */}
        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              {
                color: theme.colors.textSecondary,
                fontFamily: theme.typography.fonts.medium,
              },
            ]}>
            OTHER
          </Text>
          <Card style={styles.settingsCard}>
            {renderSettingRow(
              'Haptic Feedback',
              preferences.hapticFeedback,
              () =>
                preferences.updatePreferences({ hapticFeedback: !preferences.hapticFeedback }),
              true
            )}
            {renderSettingRow('Version', '1.0.0')}
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 17,
  },
  content: {
    padding: 16,
  },
  proCard: {
    padding: 20,
    marginBottom: 24,
  },
  proContent: {
    marginBottom: 16,
  },
  proTitle: {
    fontSize: 20,
    marginBottom: 8,
  },
  proDescription: {
    fontSize: 15,
    lineHeight: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 13,
    letterSpacing: 0.5,
    marginBottom: 8,
    paddingHorizontal: 8,
  },
  settingsCard: {
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  settingTitle: {
    fontSize: 17,
  },
  settingValue: {
    fontSize: 17,
  },
});

export default SettingsScreen;
