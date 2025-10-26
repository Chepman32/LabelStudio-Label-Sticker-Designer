// Editor Component - Toolbar with tool selection

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';

export type ToolType =
  | 'select'
  | 'text'
  | 'rectangle'
  | 'circle'
  | 'polygon'
  | 'star'
  | 'image'
  | 'barcode'
  | 'qr';

interface Tool {
  id: ToolType;
  name: string;
  icon: string;
}

const TOOLS: Tool[] = [
  { id: 'select', name: 'Select', icon: '↖️' },
  { id: 'text', name: 'Text', icon: 'T' },
  { id: 'rectangle', name: 'Rectangle', icon: '▭' },
  { id: 'circle', name: 'Circle', icon: '○' },
  { id: 'polygon', name: 'Polygon', icon: '⬡' },
  { id: 'star', name: 'Star', icon: '★' },
  { id: 'image', name: 'Image', icon: '🖼️' },
  { id: 'barcode', name: 'Barcode', icon: '|||' },
  { id: 'qr', name: 'QR Code', icon: '▦' },
];

interface ToolbarProps {
  selectedTool: ToolType;
  onToolSelect: (tool: ToolType) => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  selectedTool,
  onToolSelect,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}) => {
  const theme = useThemeStore((state) => state.theme);

  const renderTool = (tool: Tool) => {
    const isSelected = selectedTool === tool.id;

    return (
      <TouchableOpacity
        key={tool.id}
        onPress={() => onToolSelect(tool.id)}
        style={[
          styles.toolButton,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.surface,
            borderRadius: theme.borderRadius.md,
          },
        ]}>
        <Text style={[styles.toolIcon, { color: isSelected ? '#FFF' : theme.colors.text }]}>
          {tool.icon}
        </Text>
        <Text
          style={[
            styles.toolName,
            {
              color: isSelected ? '#FFF' : theme.colors.textSecondary,
              fontFamily: theme.typography.fonts.regular,
            },
          ]}>
          {tool.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[
        styles.toolbar,
        {
          backgroundColor: theme.colors.surfaceElevated,
          borderBottomColor: theme.colors.border,
        },
        theme.shadows.sm,
      ]}>
      <View style={styles.historyButtons}>
        <TouchableOpacity
          onPress={onUndo}
          disabled={!canUndo}
          style={[
            styles.historyButton,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.base,
              opacity: canUndo ? 1 : 0.4,
            },
          ]}>
          <Text style={{ fontSize: 18 }}>↶</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onRedo}
          disabled={!canRedo}
          style={[
            styles.historyButton,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.base,
              opacity: canRedo ? 1 : 0.4,
            },
          ]}>
          <Text style={{ fontSize: 18 }}>↷</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.toolsContainer}>
        {TOOLS.map((tool) => renderTool(tool))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
  },
  historyButtons: {
    flexDirection: 'row',
    gap: 8,
    marginRight: 16,
  },
  historyButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toolsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  toolButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 70,
  },
  toolIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  toolName: {
    fontSize: 11,
  },
});
