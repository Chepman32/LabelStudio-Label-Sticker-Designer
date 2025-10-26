// Editor Component - Layer Management Panel

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { Layer } from '../../types';
import { useThemeStore } from '../../stores/themeStore';
import { useDesignStore } from '../../stores/designStore';

interface LayerPanelProps {
  visible: boolean;
  onClose: () => void;
}

export const LayerPanel: React.FC<LayerPanelProps> = ({ visible, onClose }) => {
  const theme = useThemeStore((state) => state.theme);
  const currentDesign = useDesignStore((state) => state.currentDesign);
  const selectedLayerIds = useDesignStore((state) => state.selectedLayerIds);
  const selectLayer = useDesignStore((state) => state.selectLayer);
  const deleteLayer = useDesignStore((state) => state.deleteLayer);
  const updateLayer = useDesignStore((state) => state.updateLayer);
  const reorderLayer = useDesignStore((state) => state.reorderLayer);

  const translateX = useSharedValue(visible ? 0 : 300);

  React.useEffect(() => {
    translateX.value = withSpring(visible ? 0 : 300, { stiffness: 240, damping: 22 });
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  if (!currentDesign) {
    return null;
  }

  const renderLayerItem = (layer: Layer, index: number) => {
    const isSelected = selectedLayerIds.includes(layer.id);

    return (
      <TouchableOpacity
        key={layer.id}
        onPress={() => selectLayer(layer.id)}
        style={[
          styles.layerItem,
          {
            backgroundColor: isSelected ? theme.colors.primary + '20' : theme.colors.surface,
            borderColor: isSelected ? theme.colors.primary : theme.colors.border,
          },
        ]}>
        <View style={styles.layerContent}>
          <Text
            style={[
              styles.layerName,
              {
                color: theme.colors.text,
                fontFamily: theme.typography.fonts.medium,
              },
            ]}>
            {layer.name}
          </Text>
          <Text
            style={[
              styles.layerType,
              {
                color: theme.colors.textSecondary,
                fontFamily: theme.typography.fonts.regular,
              },
            ]}>
            {layer.type}
          </Text>
        </View>
        <View style={styles.layerActions}>
          <TouchableOpacity
            onPress={() => updateLayer(layer.id, { visible: !layer.visible })}
            style={styles.actionButton}>
            <Text style={{ color: theme.colors.textSecondary }}>
              {layer.visible ? '👁️' : '👁️‍🗨️'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => deleteLayer(layer.id)}
            style={styles.actionButton}>
            <Text style={{ color: theme.palette.error.main }}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Animated.View
      style={[
        styles.panel,
        {
          backgroundColor: theme.colors.surfaceElevated,
          borderLeftColor: theme.colors.border,
        },
        theme.shadows.lg,
        animatedStyle,
      ]}>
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
              fontFamily: theme.typography.fonts.semibold,
            },
          ]}>
          Layers
        </Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={{ color: theme.colors.textSecondary, fontSize: 24 }}>×</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.layerList}>
        {currentDesign.layers
          .sort((a, b) => b.zIndex - a.zIndex)
          .map((layer, index) => renderLayerItem(layer, index))}
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 300,
    borderLeftWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 18,
  },
  closeButton: {
    padding: 4,
  },
  layerList: {
    flex: 1,
  },
  layerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    margin: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  layerContent: {
    flex: 1,
  },
  layerName: {
    fontSize: 15,
    marginBottom: 2,
  },
  layerType: {
    fontSize: 12,
    textTransform: 'capitalize',
  },
  layerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 4,
  },
});
