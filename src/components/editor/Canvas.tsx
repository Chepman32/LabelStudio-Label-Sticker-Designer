// Editor Component - Main Canvas with Skia rendering

import React, { useCallback } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { Canvas, Group, Rect, Circle, Path, Text as SkiaText, Image as SkiaImage, useFont } from '@shopify/react-native-skia';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { Layer } from '../../types';
import { useDesignStore } from '../../stores/designStore';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface CanvasProps {
  width: number;
  height: number;
  layers: Layer[];
  selectedLayerIds: string[];
  onLayerSelect?: (layerId: string) => void;
}

export const EditorCanvas: React.FC<CanvasProps> = ({
  width,
  height,
  layers,
  selectedLayerIds,
  onLayerSelect,
}) => {
  const updateLayer = useDesignStore((state) => state.updateLayer);

  // Pan and zoom
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const pinchGesture = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = Math.max(0.5, Math.min(e.scale, 3));
    });

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
      translateY.value = e.translationY;
    });

  const composedGesture = Gesture.Simultaneous(pinchGesture, panGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  const renderLayer = useCallback((layer: Layer) => {
    const { transform, opacity, visible } = layer;

    if (!visible) {
      return null;
    }

    const isSelected = selectedLayerIds.includes(layer.id);

    switch (layer.type) {
      case 'shape':
        const shapeLayer = layer as Extract<Layer, { type: 'shape' }>;
        return (
          <Group
            key={layer.id}
            transform={[
              { translateX: transform.x },
              { translateY: transform.y },
              { rotate: (transform.rotation * Math.PI) / 180 },
              { scaleX: transform.scaleX },
              { scaleY: transform.scaleY },
            ]}
            opacity={opacity}>
            {shapeLayer.shapeType === 'rectangle' && (
              <Rect
                x={0}
                y={0}
                width={shapeLayer.width}
                height={shapeLayer.height}
                color={shapeLayer.fill}
                style="fill"
              />
            )}
            {shapeLayer.shapeType === 'circle' && (
              <Circle
                cx={shapeLayer.width / 2}
                cy={shapeLayer.height / 2}
                r={Math.min(shapeLayer.width, shapeLayer.height) / 2}
                color={shapeLayer.fill}
              />
            )}
            {shapeLayer.stroke && shapeLayer.strokeWidth > 0 && (
              <Rect
                x={0}
                y={0}
                width={shapeLayer.width}
                height={shapeLayer.height}
                color={shapeLayer.stroke}
                style="stroke"
                strokeWidth={shapeLayer.strokeWidth}
              />
            )}
          </Group>
        );

      case 'text':
        const textLayer = layer as Extract<Layer, { type: 'text' }>;
        return (
          <Group
            key={layer.id}
            transform={[
              { translateX: transform.x },
              { translateY: transform.y },
              { rotate: (transform.rotation * Math.PI) / 180 },
            ]}
            opacity={opacity}>
            <SkiaText
              x={0}
              y={textLayer.fontSize}
              text={textLayer.content}
              color={textLayer.color}
            />
          </Group>
        );

      case 'image':
        // Image rendering would go here
        return null;

      case 'barcode':
        // Barcode rendering would go here
        return null;

      default:
        return null;
    }
  }, [selectedLayerIds]);

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <Canvas style={{ width: width, height: height }}>
          <Group>
            {/* Background */}
            <Rect x={0} y={0} width={width} height={height} color="#FFFFFF" />

            {/* Layers */}
            {layers
              .sort((a, b) => a.zIndex - b.zIndex)
              .map((layer) => renderLayer(layer))}
          </Group>
        </Canvas>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
