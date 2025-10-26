# LabelStudio — Offline Label & Sticker Designer

> Production-ready iOS-first React Native app for designing labels, stickers, and tags — **100% offline**.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React Native](https://img.shields.io/badge/React%20Native-0.75+-green.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6+-blue.svg)
![Platform](https://img.shields.io/badge/platform-iOS-lightgrey.svg)

---

## ✨ Features

### Core Functionality
- **🎨 Design Tools**: Shapes, text, images, barcodes, and QR codes
- **📱 Gesture-First UX**: Pan, pinch, rotate, and drag with fluid animations
- **🎭 Layer Management**: Full layer system with visibility, locking, and reordering
- **↩️ Undo/Redo**: Complete history management with gesture support
- **📤 High-Res Export**: PNG, PDF, SVG at up to 1200 DPI
- **📋 Templates**: Pre-built designs for common label/sticker formats
- **💾 Local Storage**: SQLite database with offline-first architecture
- **🌓 Dark Mode**: Automatic theme switching with system integration

### Advanced Features
- **⚡ Reanimated 3**: Physics-based animations with 60 FPS performance
- **🎭 Skia Rendering**: Custom canvas rendering with particle effects
- **🔐 IAP Integration**: Pro unlock and template packs
- **📳 Haptic Feedback**: Contextual vibration feedback
- **♿ Accessibility**: VoiceOver support and Dynamic Type
- **🎯 Precision Tools**: Grid snapping, rulers, and alignment guides

---

## 🏗️ Architecture

### Tech Stack
- **Framework**: React Native 0.75+ (New Architecture)
- **Language**: TypeScript 5.6+
- **Navigation**: React Navigation 6 (Native Stack)
- **Animation**: Reanimated 3 + Gesture Handler 2
- **Rendering**: Shopify React Native Skia
- **State**: Zustand 4
- **Database**: WatermelonDB (SQLite)
- **IAP**: react-native-iap

### Project Structure
```
LabelStudio/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── base/           # Primitive components (Button, Card, Input)
│   │   └── editor/         # Editor-specific components (Canvas, Toolbar)
│   ├── screens/            # Main app screens
│   │   ├── SplashScreen.tsx
│   │   ├── OnboardingScreen.tsx
│   │   ├── LibraryScreen.tsx
│   │   ├── TemplatesScreen.tsx
│   │   ├── EditorScreen.tsx
│   │   ├── ExportScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── navigation/         # Navigation configuration
│   ├── stores/             # Zustand state management
│   │   ├── designStore.ts  # Design/canvas state
│   │   ├── libraryStore.ts # User designs & templates
│   │   ├── themeStore.ts   # Theme & appearance
│   │   ├── purchaseStore.ts# IAP state
│   │   └── preferencesStore.ts
│   ├── database/           # WatermelonDB models & schema
│   ├── theme/              # Design system tokens
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   └── spacing.ts
│   ├── types/              # TypeScript definitions
│   ├── utils/              # Helper functions
│   ├── hooks/              # Custom React hooks
│   └── services/           # External services (IAP, etc.)
├── ios/                    # iOS native code
├── android/                # Android native code (future)
├── App.tsx                 # App entry point
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: 18+ ([Download](https://nodejs.org/))
- **Xcode**: 15+ (for iOS development)
- **CocoaPods**: Latest version
- **Watchman**: For file watching (optional but recommended)

```bash
# Install Watchman (macOS)
brew install watchman

# Install CocoaPods
sudo gem install cocoapods
```

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd LabelStudio-Label-Sticker-Designer
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install iOS pods**
   ```bash
   cd ios && pod install && cd ..
   # or
   npm run pod-install
   ```

4. **Start Metro bundler**
   ```bash
   npm start
   ```

5. **Run on iOS**
   ```bash
   # In a new terminal
   npm run ios
   # or for specific device
   npm run ios -- --simulator="iPhone 15 Pro"
   ```

---

## 🎨 Design System

### Color Tokens
The app uses a comprehensive color system with light and dark themes:
- **Primary**: Blue (#2196F3)
- **Secondary**: Pink (#E91E63)
- **Semantic**: Success, Warning, Error, Info variants
- **Neutrals**: 11-step gray scale

### Typography
Built on SF Pro Text/Display with dynamic type scaling:
- **Headings**: h1–h5 (34px–17px)
- **Body**: Regular, Small
- **UI**: Button, Label, Caption

### Spacing
8pt grid system with named spacing tokens (0–32).

---

## 📱 Screens

### 1. **Splash Screen**
- Animated logo with Skia particle effects
- Auto-navigates to Onboarding or Main

### 2. **Onboarding** (First Launch)
- 3-page walkthrough with horizontal paging
- Animated page indicators

### 3. **Library** (Main Tab)
- Grid of user-created designs
- FAB for creating new designs
- Settings access

### 4. **Templates** (Tab)
- Pre-built design templates
- Filter by category and tags
- Pro badge for premium templates

### 5. **Editor** (Modal)
- Full-screen canvas with layer rendering
- Toolbar with shape/text/barcode tools
- Layer panel with visibility/lock controls
- Undo/redo with gesture support

### 6. **Export** (Tab)
- Format selection (PNG, PDF, SVG, JPG)
- Quality settings (150–1200 DPI)
- Share integration

### 7. **Settings**
- Appearance (Dark Mode)
- Editor preferences (Grid, Snap, Auto-save)
- Export defaults
- Haptic feedback toggle
- Pro unlock

---

## 🛠️ Development

### Code Quality
```bash
# Lint code
npm run lint

# Type check
npm run typecheck

# Run tests
npm test
```

### Debugging
- Use **Flipper** for advanced debugging
- Enable **Hermes** for better performance
- Use **React DevTools** for component inspection

### Performance
- **Memoization**: All heavy computations use `useMemo`/`useCallback`
- **Lazy Loading**: Components loaded on demand
- **Virtualization**: Lists use `FlatList` with `windowSize` optimization
- **Image Caching**: 50 MB cache for thumbnails

---

## 💰 Monetization (IAP)

### Products
1. **Pro Unlock** (`com.labelstudio.pro`)
   - Unlimited exports
   - High-resolution output (600+ DPI)
   - All premium templates
   - Advanced tools

2. **Template Packs** (`com.labelstudio.templates.pack[1-2]`)
   - Category-specific template bundles
   - One-time purchases

### Implementation
- Uses `react-native-iap` for purchases
- Fully offline validation
- Restore purchases support

---

## 📦 Building for Production

### iOS Release Build

1. **Update version**
   ```bash
   # In package.json and Info.plist
   ```

2. **Build**
   ```bash
   cd ios
   xcodebuild -workspace LabelStudio.xcworkspace \
              -scheme LabelStudio \
              -configuration Release \
              -archivePath build/LabelStudio.xcarchive \
              archive
   ```

3. **Export IPA**
   ```bash
   xcodebuild -exportArchive \
              -archivePath build/LabelStudio.xcarchive \
              -exportPath build \
              -exportOptionsPlist ExportOptions.plist
   ```

4. **Upload to App Store Connect**
   - Use Xcode Organizer or `xcrun altool`

---

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
# Using Detox (if configured)
npm run e2e:ios
```

---

## 🎯 Roadmap

- [x] Core editor with layer management
- [x] Export to PNG/PDF/SVG
- [x] Template system
- [x] Dark mode
- [x] IAP integration
- [ ] Android support
- [ ] Cloud sync (optional)
- [ ] Batch export
- [ ] Custom fonts
- [ ] Advanced shape tools (polygon, star)
- [ ] Image filters

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🐛 Known Issues

- **Skia rendering**: Some complex paths may render slowly on older devices
- **PDF export**: Requires additional library integration (planned)
- **Android**: Not yet implemented

---

## 📞 Support

For issues, questions, or feature requests:
- **GitHub Issues**: [Report a bug](https://github.com/yourusername/labelstudio/issues)
- **Discussions**: [Ask a question](https://github.com/yourusername/labelstudio/discussions)

---

## 🙏 Acknowledgments

- **React Native Team** for the framework
- **Shopify** for React Native Skia
- **Software Mansion** for Reanimated & Gesture Handler
- **Nozbe** for WatermelonDB

---

**Built with ❤️ for creators who design offline**
