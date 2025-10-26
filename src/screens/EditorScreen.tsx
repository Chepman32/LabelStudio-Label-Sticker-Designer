// Editor Screen - Main design canvas

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useThemeStore } from '../stores/themeStore';
import { useDesignStore } from '../stores/designStore';
import { EditorCanvas } from '../components/editor/Canvas';
import { Toolbar, ToolType } from '../components/editor/Toolbar';
import { LayerPanel } from '../components/editor/LayerPanel';

export const EditorScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useThemeStore((state) => state.theme);

  const currentDesign = useDesignStore((state) => state.currentDesign);
  const selectedLayerIds = useDesignStore((state) => state.selectedLayerIds);
  const createDesign = useDesignStore((state) => state.createDesign);
  const addLayer = useDesignStore((state) => state.addLayer);
  const undo = useDesignStore((state) => state.undo);
  const redo = useDesignStore((state) => state.redo);
  const history = useDesignStore((state) => state.history);

  const [selectedTool, setSelectedTool] = useState<ToolType>('select');
  const [showLayerPanel, setShowLayerPanel] = useState(false);

  useEffect(() => {
    // Initialize design if needed
    if (!currentDesign) {
      createDesign('label', 100, 50);
    }
  }, []);

  const handleToolSelect = (tool: ToolType) => {
    setSelectedTool(tool);

    // Add layer based on selected tool
    if (tool !== 'select' && currentDesign) {
      switch (tool) {
        case 'rectangle':
          addLayer({
            type: 'shape',
            name: 'Rectangle',
            visible: true,
            locked: false,
            opacity: 1,
            transform: {
              x: currentDesign.width / 2 - 25,
              y: currentDesign.height / 2 - 25,
              rotation: 0,
              scaleX: 1,
              scaleY: 1,
            },
            zIndex: 0,
            shapeType: 'rectangle',
            fill: theme.colors.primary,
            stroke: theme.colors.text,
            strokeWidth: 0,
            width: 50,
            height: 50,
          });
          setSelectedTool('select');
          break;

        case 'circle':
          addLayer({
            type: 'shape',
            name: 'Circle',
            visible: true,
            locked: false,
            opacity: 1,
            transform: {
              x: currentDesign.width / 2 - 25,
              y: currentDesign.height / 2 - 25,
              rotation: 0,
              scaleX: 1,
              scaleY: 1,
            },
            zIndex: 0,
            shapeType: 'circle',
            fill: theme.colors.secondary,
            stroke: theme.colors.text,
            strokeWidth: 0,
            width: 50,
            height: 50,
          });
          setSelectedTool('select');
          break;

        case 'text':
          addLayer({
            type: 'text',
            name: 'Text',
            visible: true,
            locked: false,
            opacity: 1,
            transform: {
              x: currentDesign.width / 2 - 50,
              y: currentDesign.height / 2 - 10,
              rotation: 0,
              scaleX: 1,
              scaleY: 1,
            },
            zIndex: 0,
            content: 'Sample Text',
            fontFamily: 'SF Pro Text',
            fontSize: 16,
            fontWeight: 'normal',
            color: theme.colors.text,
            alignment: 'center',
            lineHeight: 1.5,
            letterSpacing: 0,
          });
          setSelectedTool('select');
          break;
      }
    }
  };

  const handleSave = () => {
    // Save design to database
    navigation.goBack();
  };

  if (!currentDesign) {
    return null;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: theme.colors.surfaceElevated,
            borderBottomColor: theme.colors.border,
          },
        ]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <Text style={[styles.headerButtonText, { color: theme.colors.primary }]}>Cancel</Text>
        </TouchableOpacity>

        <Text
          style={[
            styles.headerTitle,
            {
              color: theme.colors.text,
              fontFamily: theme.typography.fonts.semibold,
            },
          ]}>
          {currentDesign.name}
        </Text>

        <TouchableOpacity onPress={handleSave} style={styles.headerButton}>
          <Text style={[styles.headerButtonText, { color: theme.colors.primary }]}>Save</Text>
        </TouchableOpacity>
      </View>

      {/* Toolbar */}
      <Toolbar
        selectedTool={selectedTool}
        onToolSelect={handleToolSelect}
        onUndo={undo}
        onRedo={redo}
        canUndo={history.past.length > 0}
        canRedo={history.future.length > 0}
      />

      {/* Canvas */}
      <View style={styles.canvasContainer}>
        <EditorCanvas
          width={currentDesign.width}
          height={currentDesign.height}
          layers={currentDesign.layers}
          selectedLayerIds={selectedLayerIds}
        />
      </View>

      {/* Layer Panel Toggle */}
      <TouchableOpacity
        onPress={() => setShowLayerPanel(!showLayerPanel)}
        style={[
          styles.layerToggle,
          {
            backgroundColor: theme.colors.primary,
            borderRadius: theme.borderRadius.full,
          },
          theme.shadows.md,
        ]}>
        <Text style={styles.layerToggleText}>📑</Text>
      </TouchableOpacity>

      {/* Layer Panel */}
      <LayerPanel visible={showLayerPanel} onClose={() => setShowLayerPanel(false)} />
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
  headerButton: {
    padding: 8,
    minWidth: 70,
  },
  headerButtonText: {
    fontSize: 17,
  },
  headerTitle: {
    fontSize: 17,
  },
  canvasContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  layerToggle: {
    position: 'absolute',
    bottom: 32,
    right: 16,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  layerToggleText: {
    fontSize: 24,
  },
});

export default EditorScreen;
