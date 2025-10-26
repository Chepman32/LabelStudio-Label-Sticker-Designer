// Layer Utilities

import { Layer, Transform, Point } from '../types';

/**
 * Check if a point is inside a layer's bounds
 */
export const isPointInLayer = (
  point: Point,
  layer: Layer,
  layerWidth: number,
  layerHeight: number
): boolean => {
  const { x, y, rotation, scaleX, scaleY } = layer.transform;

  // Simple bounding box check (doesn't account for rotation)
  const left = x;
  const right = x + layerWidth * scaleX;
  const top = y;
  const bottom = y + layerHeight * scaleY;

  return (
    point.x >= left &&
    point.x <= right &&
    point.y >= top &&
    point.y <= bottom
  );
};

/**
 * Get layer bounds
 */
export const getLayerBounds = (
  layer: Layer,
  layerWidth: number,
  layerHeight: number
): { x: number; y: number; width: number; height: number } => {
  const { x, y, scaleX, scaleY } = layer.transform;

  return {
    x,
    y,
    width: layerWidth * scaleX,
    height: layerHeight * scaleY,
  };
};

/**
 * Apply transform to point
 */
export const applyTransform = (
  point: Point,
  transform: Transform
): Point => {
  const { x: tx, y: ty, rotation, scaleX, scaleY } = transform;

  // Apply scale
  let x = point.x * scaleX;
  let y = point.y * scaleY;

  // Apply rotation
  if (rotation !== 0) {
    const rad = (rotation * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const newX = x * cos - y * sin;
    const newY = x * sin + y * cos;
    x = newX;
    y = newY;
  }

  // Apply translation
  x += tx;
  y += ty;

  return { x, y };
};

/**
 * Snap value to grid
 */
export const snapToGrid = (
  value: number,
  gridSize: number,
  enabled: boolean
): number => {
  if (!enabled) {
    return value;
  }
  return Math.round(value / gridSize) * gridSize;
};

/**
 * Get layer display name
 */
export const getLayerDisplayName = (layer: Layer): string => {
  if (layer.name && layer.name !== '') {
    return layer.name;
  }

  // Generate default name based on type
  switch (layer.type) {
    case 'shape':
      return `${layer.shapeType.charAt(0).toUpperCase() + layer.shapeType.slice(1)}`;
    case 'text':
      return 'Text Layer';
    case 'image':
      return 'Image';
    case 'barcode':
      return 'Barcode';
    default:
      return 'Layer';
  }
};
