# Contributing to LabelStudio

Thank you for your interest in contributing to LabelStudio! This document provides guidelines and instructions for contributing.

---

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other contributors

---

## Getting Started

### Prerequisites
- Node.js 18+
- Xcode 15+ (for iOS development)
- Familiarity with React Native, TypeScript, and Reanimated

### Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/labelstudio.git`
3. Install dependencies: `npm install`
4. Install iOS pods: `cd ios && pod install && cd ..`
5. Start development: `npm start`

---

## Development Workflow

### 1. Create a Branch
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### 2. Make Changes
- Write clean, typed TypeScript code
- Follow existing code style (enforced by ESLint/Prettier)
- Add JSDoc comments for complex functions
- Update tests if applicable

### 3. Test Your Changes
```bash
# Type check
npm run typecheck

# Lint
npm run lint

# Run tests
npm test

# Manual testing on device/simulator
npm run ios
```

### 4. Commit
Use conventional commit messages:
```bash
git commit -m "feat: add polygon shape tool"
git commit -m "fix: resolve layer ordering bug"
git commit -m "docs: update README with new features"
```

**Commit Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### 5. Push & Create PR
```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

---

## Code Style Guidelines

### TypeScript
- Use strict mode
- Avoid `any`; prefer explicit types
- Use interfaces for objects, types for unions
- Export types from `src/types/index.ts`

**Good**:
```typescript
interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ title, onPress, variant = 'primary' }) => {
  // ...
};
```

**Bad**:
```typescript
export const Button = (props: any) => {
  // ...
};
```

### React
- Use functional components with hooks
- Memoize expensive computations with `useMemo`
- Memoize callbacks with `useCallback`
- Use `React.memo` for frequently re-rendered components

**Example**:
```typescript
export const MyComponent: React.FC<Props> = React.memo(({ data }) => {
  const processedData = useMemo(() => {
    return data.map(/* ... */);
  }, [data]);

  const handlePress = useCallback(() => {
    // ...
  }, []);

  return (
    // ...
  );
});
```

### Reanimated
- Use `useSharedValue` for animated values
- Use `useAnimatedStyle` for style animations
- Use `withSpring` for physics-based animations
- Use `withTiming` for duration-based animations

**Example**:
```typescript
const scale = useSharedValue(1);

const gesture = Gesture.Tap()
  .onBegin(() => {
    scale.value = withSpring(0.96);
  })
  .onFinalize(() => {
    scale.value = withSpring(1);
  });

const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ scale: scale.value }],
}));
```

### Styling
- Use StyleSheet.create for styles
- Avoid inline styles (except for dynamic values)
- Use theme tokens from `src/theme/`
- Follow 8pt spacing grid

**Example**:
```typescript
const styles = StyleSheet.create({
  container: {
    padding: theme.spacing[4], // 16px
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
  },
});
```

---

## Project Structure

### Adding a New Component

1. Create file in `src/components/`:
   ```typescript
   // src/components/MyComponent.tsx
   import React from 'react';
   import { View, Text, StyleSheet } from 'react-native';
   import { useThemeStore } from '../stores/themeStore';

   interface MyComponentProps {
     title: string;
   }

   export const MyComponent: React.FC<MyComponentProps> = ({ title }) => {
     const theme = useThemeStore((state) => state.theme);

     return (
       <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
         <Text style={{ color: theme.colors.text }}>{title}</Text>
       </View>
     );
   };

   const styles = StyleSheet.create({
     container: {
       padding: 16,
     },
   });
   ```

2. Export from `src/components/index.ts` (if creating an index)

### Adding a New Screen

1. Create file in `src/screens/`:
   ```typescript
   // src/screens/MyScreen.tsx
   import React from 'react';
   import { View, Text, StyleSheet } from 'react-native';
   import { SafeAreaView } from 'react-native-safe-area-context';
   import { useThemeStore } from '../stores/themeStore';

   export const MyScreen = () => {
     const theme = useThemeStore((state) => state.theme);

     return (
       <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
         {/* Content */}
       </SafeAreaView>
     );
   };

   const styles = StyleSheet.create({
     container: {
       flex: 1,
     },
   });

   export default MyScreen;
   ```

2. Add to navigation in `src/navigation/RootNavigator.tsx`

### Adding a New Store

1. Create file in `src/stores/`:
   ```typescript
   // src/stores/myStore.ts
   import { create } from 'zustand';

   interface MyState {
     data: string;
     updateData: (newData: string) => void;
   }

   export const useMyStore = create<MyState>((set) => ({
     data: '',
     updateData: (newData) => set({ data: newData }),
   }));
   ```

---

## Testing

### Writing Tests

Create test files next to your components:
```
src/
  components/
    MyComponent.tsx
    MyComponent.test.tsx
```

**Example Test**:
```typescript
import React from 'react';
import { render } from '@testing-library/react-native';
import { MyComponent } from './MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    const { getByText } = render(<MyComponent title="Hello" />);
    expect(getByText('Hello')).toBeTruthy();
  });
});
```

### Running Tests
```bash
npm test                 # Run all tests
npm test -- --watch      # Watch mode
npm test -- --coverage   # With coverage
```

---

## Pull Request Process

1. **Update Documentation**: Update README/ARCHITECTURE if needed
2. **Add Tests**: Include tests for new features
3. **Pass CI**: Ensure all checks pass
4. **Request Review**: Tag relevant maintainers
5. **Address Feedback**: Respond to review comments
6. **Merge**: Maintainer will merge when approved

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How to test these changes

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows project style
- [ ] Self-review completed
- [ ] Tests added/updated
- [ ] Documentation updated
```

---

## Performance Guidelines

- **Avoid Heavy Computations**: Move to worklets or background threads
- **Memoize**: Use `useMemo` for expensive calculations
- **Virtualize Lists**: Use `FlatList` with proper configuration
- **Optimize Images**: Compress and cache images
- **Profile Regularly**: Use Flipper to monitor performance

---

## Debugging Tips

### React Native Debugger
1. Open React Native Debugger
2. Enable "Debug JS Remotely" in dev menu
3. Use Redux DevTools for store inspection

### Flipper
1. Install Flipper
2. Connect to app
3. Use Layout, Network, and Performance plugins

### Reanimated
- Use `console.log` in worklets (limited support)
- Check "Show Perf Monitor" in dev menu

---

## Resources

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Reanimated Docs](https://docs.swmansion.com/react-native-reanimated/)
- [Skia Docs](https://shopify.github.io/react-native-skia/)
- [Zustand Docs](https://github.com/pmndrs/zustand)

---

## Questions?

- **General**: Open a [Discussion](https://github.com/yourusername/labelstudio/discussions)
- **Bugs**: Open an [Issue](https://github.com/yourusername/labelstudio/issues)
- **Security**: Email security@yourcompany.com

---

**Thank you for contributing! 🎉**
