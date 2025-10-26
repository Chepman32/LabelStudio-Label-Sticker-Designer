// App Constants

export const APP_NAME = 'LabelStudio';
export const APP_VERSION = '1.0.0';

// Design constants
export const DEFAULT_LABEL_WIDTH = 100; // mm
export const DEFAULT_LABEL_HEIGHT = 50; // mm
export const MIN_LABEL_SIZE = 10; // mm
export const MAX_LABEL_SIZE = 300; // mm

// Export constants
export const DEFAULT_DPI = 300;
export const HIGH_DPI = 600;
export const ULTRA_DPI = 1200;

export const DPI_MAP = {
  low: 150,
  medium: 300,
  high: 600,
  ultra: 1200,
} as const;

// Layer constants
export const MAX_LAYERS = 100;
export const DEFAULT_LAYER_OPACITY = 1;

// Grid constants
export const DEFAULT_GRID_SIZE = 10; // mm
export const MIN_GRID_SIZE = 1;
export const MAX_GRID_SIZE = 50;

// IAP Product IDs (replace with actual product IDs)
export const PRODUCT_IDS = {
  PRO_UNLOCK: 'com.labelstudio.pro',
  TEMPLATE_PACK_1: 'com.labelstudio.templates.pack1',
  TEMPLATE_PACK_2: 'com.labelstudio.templates.pack2',
} as const;

// File paths
export const DESIGNS_DIR = 'designs';
export const TEMPLATES_DIR = 'templates';
export const EXPORTS_DIR = 'exports';
export const CACHE_DIR = 'cache';

// Animation constants
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 250,
  slow: 400,
} as const;

export const SPRING_CONFIG = {
  stiffness: 240,
  damping: 18,
} as const;

// Performance
export const VIRTUALIZATION_THRESHOLD = 50;
export const IMAGE_CACHE_SIZE = 50 * 1024 * 1024; // 50 MB
