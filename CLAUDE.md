# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a TodoApp built with Expo (SDK ~54) and React Native using the modern app router architecture (expo-router v6). The app uses file-based routing and includes:

- SQLite database (expo-sqlite) for data persistence
- Tab-based navigation with React Navigation
- Dark mode support with automatic theme switching
- TypeScript for type safety
- React 19 and React Native 0.81.5
- Expo's new architecture enabled (`newArchEnabled: true`)
- React Compiler enabled (experimental)
- Typed routes enabled (experimental)

## Development Commands

### Starting the App
```bash
npm start                 # Start Expo development server
npm run android          # Start on Android emulator
npm run ios              # Start on iOS simulator
npm run web              # Start web version
```

### Code Quality
```bash
npm run lint             # Run ESLint
```

### Project Management
```bash
npm install              # Install dependencies
npm run reset-project    # Move starter code to app-example/ and create blank app/
```

## Architecture

### File-Based Routing (Expo Router)
The app uses Expo Router with file-based routing. Routes are defined by the file structure in the `app/` directory:

- `app/_layout.tsx` - Root layout with Stack navigator and ThemeProvider
- `app/(tabs)/` - Tab navigation group
  - `app/(tabs)/_layout.tsx` - Tab layout configuration
  - `app/(tabs)/index.tsx` - Home tab
  - `app/(tabs)/explore.tsx` - Explore tab
- `app/modal.tsx` - Modal screen

The anchor is set to `(tabs)` via `unstable_settings` in the root layout.

### Theming System
Theme configuration lives in `constants/theme.ts`:
- `Colors` object with light/dark mode palettes
- `Fonts` object with platform-specific font definitions (iOS, web, default)
- Theme detection via `hooks/use-color-scheme.ts` (with web variant)
- Theme application via `hooks/use-theme-color.ts`

Themed components (`themed-text.tsx`, `themed-view.tsx`) automatically adapt to the active color scheme.

### Component Organization
- `components/` - Shared components (themed wrappers, UI elements)
- `components/ui/` - Low-level UI components (icon-symbol with iOS variant)
- `hooks/` - Custom React hooks (theme-related)
- `constants/` - App-wide constants (colors, fonts)

### Platform-Specific Files
Use `.ios.tsx`, `.android.tsx`, or `.web.ts` extensions for platform-specific implementations (e.g., `icon-symbol.ios.tsx`).

### Database
The app is configured with expo-sqlite plugin for local data persistence. Database operations should be implemented using the expo-sqlite v16 API.

## Key Technical Details

### Navigation
- Uses `@react-navigation/native` with bottom tabs
- Custom haptic feedback on tab press via `HapticTab` component
- SF Symbols icons via `IconSymbol` component (platform-aware)

### Styling
- No CSS-in-JS library configured (vanilla React Native styles)
- Color scheme detection with system preference support
- Platform-specific font rendering

### Asset Management
- Icons: `assets/images/icon.png`
- Android adaptive icons with foreground/background/monochrome variants
- Splash screen configured with light/dark variants
- Favicon for web builds

### Build Configuration
- Web output: static
- Android: edge-to-edge enabled, predictive back disabled
- iOS: tablet support enabled
- URL scheme: `todoapp://`

## Import Aliases

Use `@/` alias for imports:
```typescript
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
```

## SQLite Database

When implementing database features:
- Use expo-sqlite v16 API (configured in plugins)
- Database operations should be async
- Consider adding migrations/schema management utilities
