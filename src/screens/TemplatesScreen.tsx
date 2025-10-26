// Templates Screen

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../stores/themeStore';
import { useLibraryStore } from '../stores/libraryStore';
import { Card } from '../components/base/Card';
import { Template } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 48) / 2;

// Mock templates
const MOCK_TEMPLATES: Template[] = [
  {
    id: '1',
    name: 'Address Label',
    category: 'Labels',
    format: 'label',
    width: 100,
    height: 50,
    layers: [],
    thumbnailUri: '',
    isPro: false,
    tags: ['address', 'mail'],
  },
  {
    id: '2',
    name: 'Product Sticker',
    category: 'Stickers',
    format: 'sticker',
    width: 80,
    height: 80,
    layers: [],
    thumbnailUri: '',
    isPro: false,
    tags: ['product', 'circular'],
  },
  {
    id: '3',
    name: 'Price Tag',
    category: 'Tags',
    format: 'tag',
    width: 60,
    height: 40,
    layers: [],
    thumbnailUri: '',
    isPro: true,
    tags: ['price', 'retail'],
  },
];

export const TemplatesScreen = () => {
  const navigation = useNavigation();
  const theme = useThemeStore((state) => state.theme);
  const templates = useLibraryStore((state) => state.templates);
  const loadTemplates = useLibraryStore((state) => state.loadTemplates);

  useEffect(() => {
    loadTemplates(MOCK_TEMPLATES);
  }, []);

  const handleSelectTemplate = (template: Template) => {
    navigation.navigate('Editor' as never, { templateId: template.id } as never);
  };

  const renderTemplateCard = ({ item }: { item: Template }) => {
    return (
      <Card
        onPress={() => handleSelectTemplate(item)}
        style={[styles.card, { width: CARD_WIDTH }]}>
        <View
          style={[
            styles.thumbnail,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.md,
            },
          ]}>
          <Text style={styles.placeholderIcon}>
            {item.format === 'label' ? '🏷️' : item.format === 'sticker' ? '⭐' : '🔖'}
          </Text>
          {item.isPro && (
            <View
              style={[
                styles.proBadge,
                {
                  backgroundColor: theme.palette.secondary.main,
                  borderRadius: theme.borderRadius.sm,
                },
              ]}>
              <Text style={styles.proText}>PRO</Text>
            </View>
          )}
        </View>
        <View style={styles.cardContent}>
          <Text
            style={[
              styles.templateName,
              {
                color: theme.colors.text,
                fontFamily: theme.typography.fonts.medium,
              },
            ]}
            numberOfLines={1}>
            {item.name}
          </Text>
          <Text
            style={[
              styles.templateInfo,
              {
                color: theme.colors.textSecondary,
                fontFamily: theme.typography.fonts.regular,
              },
            ]}>
            {item.category} • {item.width}×{item.height}mm
          </Text>
        </View>
      </Card>
    );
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
          Templates
        </Text>
      </View>

      <FlatList
        data={templates}
        renderItem={renderTemplateCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
      />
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
  grid: {
    padding: 16,
  },
  row: {
    gap: 16,
  },
  card: {
    marginBottom: 16,
    padding: 12,
  },
  thumbnail: {
    width: '100%',
    aspectRatio: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  placeholderIcon: {
    fontSize: 40,
  },
  proBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  proText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  cardContent: {
    gap: 4,
  },
  templateName: {
    fontSize: 15,
  },
  templateInfo: {
    fontSize: 12,
  },
});

export default TemplatesScreen;
