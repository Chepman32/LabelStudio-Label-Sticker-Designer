# LabelStudio Architecture Documentation

## System Overview

LabelStudio is a production-ready, offline-first label and sticker design app built with React Native. The architecture emphasizes **performance**, **offline-first data**, and **gesture-driven UX**.

---

## Core Principles

1. **Offline-First**: All data is stored locally; no network dependencies
2. **Gesture-Driven**: Primary interactions use native gestures (pan, pinch, tap)
3. **Performance**: 60 FPS animations; optimized rendering with Skia
4. **Type-Safe**: Full TypeScript coverage with strict mode
5. **Modular**: Clear separation of concerns across stores, components, and services

---

## Technology Stack

### Framework & Runtime
- **React Native 0.75+**: New Architecture (Fabric + TurboModules)
- **TypeScript 5.6+**: Strict type checking
- **Hermes**: JavaScript engine for better performance

### UI & Animation
- **React Navigation 6**: Native stack navigation
- **Reanimated 3**: Worklet-based animations on UI thread
- **Gesture Handler 2**: Native gesture recognition
- **Shopify Skia**: Custom 2D rendering (canvas, particles, effects)

### State Management
- **Zustand 4**: Lightweight state with selectors
  - `designStore`: Current design, layers, history
  - `libraryStore`: User designs, templates, filters
  - `themeStore`: Theme mode, colors
  - `purchaseStore`: IAP state
  - `preferencesStore`: User settings

### Data Persistence
- **WatermelonDB**: SQLite ORM with reactive queries
- **React Native FS**: File system access for exports
- **AsyncStorage**: Simple key-value storage

### In-App Purchases
- **react-native-iap**: IAP integration for iOS (StoreKit)

---

## Data Flow

### Design Editing Flow

```
User Gesture
    ↓
Gesture Handler (native)
    ↓
Reanimated Worklet (UI thread)
    ↓
Update Shared Value
    ↓
Zustand Store Action
    ↓
Update Design State
    ↓
Save to History (undo/redo)
    ↓
Re-render Canvas (Skia)
```

### Persistence Flow

```
Design Update
    ↓
Zustand Store
    ↓
WatermelonDB Writer
    ↓
SQLite Database
    ↓
(On Export)
    ↓
Skia Renderer → Image Buffer
    ↓
RNFS → File System
    ↓
Share API
```

---

## Component Architecture

### Base Components
Located in `src/components/base/`:
- **Button**: Animated button with haptic feedback
- **Card**: Pressable card with spring animations
- **Input**: Text input with animated borders

All base components:
- Use Reanimated for animations
- Support theme customization
- Include accessibility labels
- Implement haptic feedback

### Editor Components
Located in `src/components/editor/`:
- **Canvas**: Skia-rendered canvas with layers
- **Toolbar**: Tool selection with undo/redo
- **LayerPanel**: Layer list with visibility/lock controls

### Screen Components
Located in `src/screens/`:
- Full-screen views
- Use SafeAreaView for notch handling
- Integrate with navigation
- Connect to Zustand stores

---

## State Management

### Zustand Store Pattern

Each store follows this structure:

```typescript
interface StoreState {
  // State
  data: DataType;

  // Actions
  updateData: (newData: DataType) => void;

  // Computed/Selectors (via get())
  getFilteredData: () => DataType[];
}

export const useStore = create<StoreState>((set, get) => ({
  data: initialData,

  updateData: (newData) => set({ data: newData }),

  getFilteredData: () => {
    // Compute derived state
    return get().data.filter(...);
  },
}));
```

### Store Responsibilities

| Store | Responsibility |
|-------|---------------|
| `designStore` | Current design, layers, selection, history |
| `libraryStore` | User designs, templates, search/filter |
| `themeStore` | Theme mode, color scheme |
| `purchaseStore` | IAP products, purchase state |
| `preferencesStore` | User settings (grid, units, etc.) |

---

## Database Schema

### WatermelonDB Tables

#### `designs`
- `id`: UUID
- `name`: String
- `format`: Enum (label, sticker, badge, tag)
- `width`, `height`: Numbers (mm)
- `layers_json`: JSON string (array of layers)
- `thumbnail_uri`: String (optional)
- `tags_json`: JSON string (array)
- `created_at`, `updated_at`: Timestamps

#### `templates`
- `id`: UUID
- `name`: String
- `category`: String
- `format`: Enum
- `width`, `height`: Numbers
- `layers_json`: JSON string
- `thumbnail_uri`: String
- `is_pro`: Boolean
- `tags_json`: JSON string

### Layer Data Structure

Layers are stored as JSON in the `layers_json` column:

```typescript
{
  id: string,
  type: 'shape' | 'text' | 'image' | 'barcode',
  name: string,
  visible: boolean,
  locked: boolean,
  opacity: number,
  transform: {
    x: number,
    y: number,
    rotation: number,
    scaleX: number,
    scaleY: number,
  },
  zIndex: number,
  // Type-specific properties
  ...
}
```

---

## Animation System

### Reanimated Patterns

#### Spring Animation
```typescript
const scale = useSharedValue(1);
scale.value = withSpring(0.96, { stiffness: 240, damping: 18 });
```

#### Timing Animation
```typescript
const opacity = useSharedValue(0);
opacity.value = withTiming(1, { duration: 250, easing: Easing.out(Easing.cubic) });
```

#### Gesture-Driven Animation
```typescript
const gesture = Gesture.Pan()
  .onUpdate((e) => {
    translateX.value = e.translationX;
  })
  .onEnd(() => {
    translateX.value = withSpring(0);
  });
```

### Performance Optimization
- **Worklets**: Heavy computations run on UI thread
- **useAnimatedStyle**: Memoized style calculations
- **runOnJS**: Callback to JS thread for non-UI updates

---

## Rendering Pipeline

### Skia Canvas Rendering

1. **Layer Sorting**: Layers sorted by `zIndex`
2. **Transform Application**: Apply rotation, scale, translation
3. **Shape Rendering**: Use Skia primitives (Rect, Circle, Path)
4. **Text Rendering**: Skia Text with font support
5. **Image Rendering**: Skia Image with filters
6. **Compositing**: Blend layers with opacity

### Export Process

1. **Create Skia Surface**: At target DPI (e.g., 600)
2. **Render All Layers**: Draw to surface
3. **Encode Image**: PNG/JPG encoding
4. **Save to File**: RNFS write
5. **Share**: Native share sheet

---

## Navigation Structure

### Stack Navigator
```
RootStack
├── Splash (initial)
├── Onboarding
├── Main (Tab Navigator)
│   ├── Library
│   ├── Templates
│   └── Export
├── Editor (modal)
└── Settings
```

### Navigation Flow
- **Splash → Onboarding**: First launch
- **Splash → Main**: Returning user
- **Library → Editor**: Create/edit design
- **Templates → Editor**: Use template
- **Editor → Library**: Save & back

---

## IAP Integration

### Purchase Flow

1. **Initialize**: `iapService.initialize()`
2. **Load Products**: `getProducts()`
3. **Purchase**: `requestPurchase(productId)`
4. **Handle Update**: `purchaseUpdatedListener`
5. **Verify**: Local receipt validation
6. **Grant**: Update `purchaseStore`
7. **Finish**: `finishTransaction()`

### Products
- `com.labelstudio.pro`: Pro unlock (non-consumable)
- `com.labelstudio.templates.pack1`: Template pack (non-consumable)

---

## Performance Budgets

### Target Metrics
- **JS Frame Rate**: 60 FPS (16.67ms/frame)
- **UI Frame Rate**: 60 FPS
- **App Launch**: < 2s (splash → main)
- **Canvas Render**: < 33ms (30 FPS minimum)
- **Export Time**: < 5s for 600 DPI PNG

### Optimization Strategies
- **Memoization**: `useMemo`, `useCallback`, `React.memo`
- **Lazy Loading**: Dynamic imports for heavy components
- **Virtualization**: `FlatList` with `windowSize={5}`
- **Image Caching**: LRU cache (50 MB limit)
- **Debouncing**: Search/filter inputs debounced (300ms)

---

## Error Handling

### Patterns

```typescript
try {
  await exportAsPNG(design, options);
} catch (error) {
  console.error('Export failed:', error);
  Alert.alert('Export Failed', error.message);
}
```

### Error Boundaries
- Wrap screens in ErrorBoundary
- Fallback UI for crashes
- Log errors to analytics (future)

---

## Testing Strategy

### Unit Tests
- **Utils**: Export, layer calculations
- **Stores**: State updates, selectors
- **Components**: Render, props

### Integration Tests
- **Navigation**: Screen transitions
- **Database**: CRUD operations
- **IAP**: Purchase flow (mocked)

### E2E Tests (Future)
- Detox for full user flows
- Screenshot testing

---

## Security Considerations

### Data
- **Local Only**: No network transmission
- **File Permissions**: Scoped to app sandbox
- **IAP**: Receipt validation

### Privacy
- **No Analytics**: No tracking by default
- **No Telemetry**: Fully offline
- **Photo Library**: Permission-gated

---

## Future Enhancements

1. **Cloud Sync** (optional)
   - End-to-end encrypted
   - User opt-in only

2. **Collaboration**
   - Local network sharing (AirDrop, etc.)

3. **Advanced Tools**
   - Vector path editing
   - Custom fonts
   - Image filters

4. **Android Support**
   - Port to Android
   - Material Design variant

---

## Deployment

### iOS App Store

1. **Prepare**
   - Update version in `Info.plist`
   - Generate screenshots
   - Write app description

2. **Build**
   - Archive in Xcode
   - Validate build

3. **Upload**
   - Submit to App Store Connect
   - Fill metadata

4. **Review**
   - Respond to reviewer questions
   - Approve for release

---

## Maintenance

### Regular Tasks
- Dependency updates (monthly)
- Security audits (quarterly)
- Performance profiling (per release)
- User feedback review (weekly)

---

**Last Updated**: 2025-10-26
