// Export Screen

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../stores/themeStore';
import { useDesignStore } from '../stores/designStore';
import { Button } from '../components/base/Button';
import { Card } from '../components/base/Card';
import { ExportFormat } from '../types';

export const ExportScreen = () => {
  const theme = useThemeStore((state) => state.theme);
  const currentDesign = useDesignStore((state) => state.currentDesign);

  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('png');
  const [quality, setQuality] = useState<'low' | 'medium' | 'high' | 'ultra'>('high');

  const exportFormats: Array<{ format: ExportFormat; name: string; icon: string }> = [
    { format: 'png', name: 'PNG Image', icon: '🖼️' },
    { format: 'pdf', name: 'PDF Document', icon: '📄' },
    { format: 'svg', name: 'SVG Vector', icon: '✏️' },
    { format: 'jpg', name: 'JPEG Image', icon: '📷' },
  ];

  const qualityOptions: Array<{ value: typeof quality; label: string; dpi: string }> = [
    { value: 'low', label: 'Low', dpi: '150 DPI' },
    { value: 'medium', label: 'Medium', dpi: '300 DPI' },
    { value: 'high', label: 'High', dpi: '600 DPI' },
    { value: 'ultra', label: 'Ultra', dpi: '1200 DPI' },
  ];

  const handleExport = async () => {
    if (!currentDesign) {
      Alert.alert('No Design', 'Please create a design first');
      return;
    }

    try {
      // Export logic would go here
      // For now, just show success message
      Alert.alert(
        'Export Successful',
        `Your design has been exported as ${selectedFormat.toUpperCase()} at ${quality} quality`
      );
    } catch (error) {
      Alert.alert('Export Failed', 'An error occurred while exporting your design');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View
        style={[
          styles.header,
          {
            borderBottomColor: theme.colors.border,
          },
        ]}>
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.text,
              fontFamily: theme.typography.fonts.bold,
            },
          ]}>
          Export
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Current Design Preview */}
        {currentDesign && (
          <Card style={styles.previewCard}>
            <View
              style={[
                styles.preview,
                {
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.borderRadius.md,
                },
              ]}>
              <Text style={styles.previewIcon}>🏷️</Text>
            </View>
            <Text
              style={[
                styles.designName,
                {
                  color: theme.colors.text,
                  fontFamily: theme.typography.fonts.medium,
                },
              ]}>
              {currentDesign.name}
            </Text>
            <Text
              style={[
                styles.designInfo,
                {
                  color: theme.colors.textSecondary,
                  fontFamily: theme.typography.fonts.regular,
                },
              ]}>
              {currentDesign.width}×{currentDesign.height}mm • {currentDesign.layers.length}{' '}
              layers
            </Text>
          </Card>
        )}

        {/* Format Selection */}
        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              {
                color: theme.colors.text,
                fontFamily: theme.typography.fonts.semibold,
              },
            ]}>
            Export Format
          </Text>
          <View style={styles.formatGrid}>
            {exportFormats.map((fmt) => (
              <Card
                key={fmt.format}
                onPress={() => setSelectedFormat(fmt.format)}
                style={[
                  styles.formatCard,
                  {
                    borderWidth: 2,
                    borderColor:
                      selectedFormat === fmt.format
                        ? theme.colors.primary
                        : 'transparent',
                  },
                ]}>
                <Text style={styles.formatIcon}>{fmt.icon}</Text>
                <Text
                  style={[
                    styles.formatName,
                    {
                      color: theme.colors.text,
                      fontFamily: theme.typography.fonts.medium,
                    },
                  ]}>
                  {fmt.name}
                </Text>
              </Card>
            ))}
          </View>
        </View>

        {/* Quality Selection */}
        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              {
                color: theme.colors.text,
                fontFamily: theme.typography.fonts.semibold,
              },
            ]}>
            Export Quality
          </Text>
          <View style={styles.qualityOptions}>
            {qualityOptions.map((opt) => (
              <Card
                key={opt.value}
                onPress={() => setQuality(opt.value)}
                style={[
                  styles.qualityCard,
                  {
                    borderWidth: 2,
                    borderColor:
                      quality === opt.value ? theme.colors.primary : 'transparent',
                  },
                ]}>
                <Text
                  style={[
                    styles.qualityLabel,
                    {
                      color: theme.colors.text,
                      fontFamily: theme.typography.fonts.medium,
                    },
                  ]}>
                  {opt.label}
                </Text>
                <Text
                  style={[
                    styles.qualityDpi,
                    {
                      color: theme.colors.textSecondary,
                      fontFamily: theme.typography.fonts.regular,
                    },
                  ]}>
                  {opt.dpi}
                </Text>
              </Card>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Export & Share"
          onPress={handleExport}
          variant="primary"
          size="lg"
          fullWidth
          disabled={!currentDesign}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 28,
  },
  content: {
    padding: 16,
  },
  previewCard: {
    padding: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  preview: {
    width: '100%',
    aspectRatio: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  previewIcon: {
    fontSize: 48,
  },
  designName: {
    fontSize: 17,
    marginBottom: 4,
  },
  designInfo: {
    fontSize: 13,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 17,
    marginBottom: 12,
  },
  formatGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  formatCard: {
    width: '48%',
    padding: 16,
    alignItems: 'center',
  },
  formatIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  formatName: {
    fontSize: 13,
  },
  qualityOptions: {
    gap: 12,
  },
  qualityCard: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  qualityLabel: {
    fontSize: 15,
  },
  qualityDpi: {
    fontSize: 13,
  },
  footer: {
    padding: 16,
    paddingBottom: 32,
  },
});

export default ExportScreen;
