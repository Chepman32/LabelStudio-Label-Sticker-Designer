# Changelog

All notable changes to LabelStudio will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-26

### Added

#### Core Features
- **Design Editor**: Full-featured label and sticker designer with gesture controls
- **Layer Management**: Complete layer system with visibility, locking, and z-index reordering
- **Shape Tools**: Rectangle, circle, ellipse, polygon, and star shapes
- **Text Editor**: Multi-line text with font customization and formatting
- **Barcode/QR**: Generate barcodes (Code128, EAN13, UPC) and QR codes
- **Image Import**: Import photos from library with basic filters
- **Undo/Redo**: Full history management with unlimited undo/redo
- **Templates**: Pre-built design templates for common label formats

#### Export & Sharing
- **Multi-Format Export**: PNG, PDF, SVG, and JPEG
- **High Resolution**: Export up to 1200 DPI for professional printing
- **Quality Settings**: Low (150 DPI), Medium (300 DPI), High (600 DPI), Ultra (1200 DPI)
- **Native Sharing**: Share exported files via system share sheet

#### UI/UX
- **Gesture-First Design**: Pan, pinch, rotate, and drag interactions
- **Smooth Animations**: Physics-based animations with Reanimated 3
- **Skia Rendering**: Custom canvas rendering with particle effects
- **Splash Screen**: Animated logo with particle explosion
- **Onboarding**: 3-page walkthrough for first-time users
- **Dark Mode**: Automatic theme switching with system integration
- **Haptic Feedback**: Contextual vibration feedback for interactions

#### Data & Storage
- **Offline-First**: All data stored locally in SQLite database
- **Auto-Save**: Automatic design saving (configurable)
- **Library**: Grid view of all user designs with search and filters
- **Templates Library**: Categorized template browser with Pro badge

#### Monetization
- **Pro Unlock**: In-app purchase for premium features
  - Unlimited exports
  - High-resolution output (600+ DPI)
  - All premium templates
  - Advanced tools
- **Template Packs**: Category-specific template bundles

#### Settings & Preferences
- **Appearance**: Dark mode toggle
- **Editor Settings**: Grid display, snap-to-grid, units (mm/in/px)
- **Export Defaults**: Default quality and format
- **Haptic Feedback**: Toggle vibration feedback
- **Auto-Save**: Enable/disable automatic saving

#### Developer Features
- **TypeScript**: Full type coverage with strict mode
- **Design System**: Comprehensive color, typography, and spacing tokens
- **Zustand Stores**: Modular state management
- **WatermelonDB**: SQLite ORM with reactive queries
- **Performance Optimized**: Memoization, lazy loading, virtualization

### Technical Stack
- React Native 0.75+ (New Architecture)
- TypeScript 5.6+
- Reanimated 3.16+
- Gesture Handler 2.20+
- Shopify React Native Skia 1.5+
- React Navigation 6
- Zustand 4
- WatermelonDB 0.27+

### Supported Platforms
- iOS 14.0+ ✅
- Android (planned for future release)

---

## [Unreleased]

### Planned Features
- Android support
- Cloud sync (optional, end-to-end encrypted)
- Batch export
- Custom fonts
- Advanced shape tools (custom polygons)
- Image filters and effects
- Collaboration features (local network sharing)
- Print preview
- Custom templates creation

---

[1.0.0]: https://github.com/yourusername/labelstudio/releases/tag/v1.0.0
