// Library Screen - User's saved designs

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../stores/themeStore';
import { useLibraryStore } from '../stores/libraryStore';
import { useDesignStore } from '../stores/designStore';
import { Card } from '../components/base/Card';
import { Button } from '../components/base/Button';
import { Design } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 48) / 2;

export const LibraryScreen = () => {
  const navigation = useNavigation();
  const theme = useThemeStore((state) => state.theme);
  const designs = useLibraryStore((state) => state.designs);
  const loadDesigns = useLibraryStore((state) => state.loadDesigns);
  const createDesign = useDesignStore((state) => state.createDesign);

  useEffect(() => {
    // Load designs from database
    // For now, use empty array
    loadDesigns([]);
  }, []);

  const handleCreateNew = () => {
    createDesign('label', 100, 50);
    navigation.navigate('Editor' as never);
  };

  const handleOpenDesign = (design: Design) => {
    navigation.navigate('Editor' as never, { designId: design.id } as never);
  };

  const renderDesignCard = ({ item }: { item: Design }) => {
    return (
      <Card
        onPress={() => handleOpenDesign(item)}
        style={[styles.card, { width: CARD_WIDTH }]}>
        <View
          style={[
            styles.thumbnail,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.md,
            },
          ]}>
          <Text style={styles.placeholderIcon}>🏷️</Text>
        </View>
        <View style={styles.cardContent}>
          <Text
            style={[
              styles.designName,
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
              styles.designInfo,
              {
                color: theme.colors.textSecondary,
                fontFamily: theme.typography.fonts.regular,
              },
            ]}>
            {item.width}×{item.height}mm • {item.layers.length} layers
          </Text>
        </View>
      </Card>
    );
  };

  const renderEmpty = () => (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>📭</Text>
      <Text
        style={[
          styles.emptyTitle,
          {
            color: theme.colors.text,
            fontFamily: theme.typography.fonts.semibold,
          },
        ]}>
        No Designs Yet
      </Text>
      <Text
        style={[
          styles.emptyText,
          {
            color: theme.colors.textSecondary,
            fontFamily: theme.typography.fonts.regular,
          },
        ]}>
        Create your first label or sticker design
      </Text>
    </View>
  );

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
          My Designs
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Settings' as never)}
          style={styles.settingsButton}>
          <Text style={{ fontSize: 24 }}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={designs}
        renderItem={renderDesignCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        ListEmptyComponent={renderEmpty}
        columnWrapperStyle={styles.row}
      />

      <View style={[styles.fab, theme.shadows.lg]}>
        <Button
          title="+ New Design"
          onPress={handleCreateNew}
          variant="primary"
          size="lg"
          style={styles.fabButton}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 28,
  },
  settingsButton: {
    padding: 8,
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
  },
  placeholderIcon: {
    fontSize: 40,
  },
  cardContent: {
    gap: 4,
  },
  designName: {
    fontSize: 15,
  },
  designInfo: {
    fontSize: 12,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    left: 16,
    right: 16,
  },
  fabButton: {
    width: '100%',
  },
});

export default LibraryScreen;
