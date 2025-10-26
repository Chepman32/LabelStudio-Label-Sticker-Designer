// Core domain types for LabelStudio

export type DesignFormat = 'label' | 'sticker' | 'badge' | 'tag';
export type ShapeType = 'rectangle' | 'circle' | 'ellipse' | 'polygon' | 'star' | 'triangle';
export type ExportFormat = 'png' | 'pdf' | 'svg' | 'jpg';
export type TextAlignment = 'left' | 'center' | 'right' | 'justify';
export type FontWeight = 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';

export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Transform {
  x: number;
  y: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
}

// Layer types
export interface BaseLayer {
  id: string;
  type: string;
  name: string;
  visible: boolean;
  locked: boolean;
  opacity: number;
  transform: Transform;
  zIndex: number;
}

export interface ShapeLayer extends BaseLayer {
  type: 'shape';
  shapeType: ShapeType;
  fill: string;
  stroke: string;
  strokeWidth: number;
  width: number;
  height: number;
  cornerRadius?: number;
  sides?: number; // for polygon/star
}

export interface TextLayer extends BaseLayer {
  type: 'text';
  content: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: FontWeight;
  color: string;
  alignment: TextAlignment;
  lineHeight: number;
  letterSpacing: number;
}

export interface ImageLayer extends BaseLayer {
  type: 'image';
  uri: string;
  width: number;
  height: number;
  filters?: ImageFilter[];
}

export interface BarcodeLayer extends BaseLayer {
  type: 'barcode';
  content: string;
  format: 'qr' | 'code128' | 'ean13' | 'upc';
  size: number;
}

export type Layer = ShapeLayer | TextLayer | ImageLayer | BarcodeLayer;

export interface ImageFilter {
  type: 'brightness' | 'contrast' | 'saturation' | 'blur' | 'grayscale';
  value: number;
}

// Design/Project
export interface Design {
  id: string;
  name: string;
  format: DesignFormat;
  width: number;
  height: number;
  layers: Layer[];
  thumbnailUri?: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

// Templates
export interface Template {
  id: string;
  name: string;
  category: string;
  format: DesignFormat;
  width: number;
  height: number;
  layers: Layer[];
  thumbnailUri: string;
  isPro: boolean;
  tags: string[];
}

// User preferences
export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  units: 'mm' | 'in' | 'px';
  gridEnabled: boolean;
  gridSize: number;
  snapToGrid: boolean;
  autoSave: boolean;
  exportQuality: 'low' | 'medium' | 'high' | 'ultra';
  hapticFeedback: boolean;
}

// IAP
export interface PurchaseState {
  isPro: boolean;
  ownedPacks: string[];
  purchasedItems: string[];
}

// Export options
export interface ExportOptions {
  format: ExportFormat;
  quality: number;
  dpi: number;
  transparent: boolean;
  includeBleed: boolean;
  bleedSize: number;
}

// History/Undo
export interface HistoryState {
  past: Design[];
  present: Design;
  future: Design[];
}

// Component prop types
export type PropType = 'string' | 'number' | 'boolean' | 'color' | 'icon' | 'enum' | 'opacity' | 'angle' | 'length' | 'imageUri';

export type GestureType = 'tap' | 'doubleTap' | 'longPress' | 'pan' | 'pinch' | 'drag' | 'scroll' | 'fling' | 'edgeSwipe' | 'hover' | 'pressAndHold';
