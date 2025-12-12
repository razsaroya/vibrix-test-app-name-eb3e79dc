# AI App Builder - Code Agent Instructions

This document provides clear instructions for the code agent on how to implement features in this Expo + React Native app skeleton.
Always update this document when adding new features/screens or modify existing ones.

## 🏗️ Current Structure

```
├── app/                       # Expo Router file-based routing
│   ├── _layout.tsx           # Root layout and router (main entry point)
│   ├── index.tsx             # Home screen (/) - minimal placeholder
│   ├── auth.tsx              # Auth screen (/auth) - placeholder
│   ├── profile.tsx           # Profile screen (/profile) - placeholder
│   └── list.tsx              # List screen (/list) - placeholder
├── screens/
│   ├── AuthScreen.tsx        # Auth screen component (from template)
│   ├── DetailScreen.tsx      # Detail screen component (from template)
│   ├── HomeScreen.tsx        # Home screen component (minimal)
│   ├── ListScreen.tsx        # List screen component (from template)
│   ├── ProfileScreen.tsx     # Profile screen component (from template)
│   ├── SettingsScreen.tsx    # Settings screen component (minimal)
│   └── index.ts              # Screen exports
├── components/
│   ├── shared/               # Minimal shared components
│   │   ├── Header.tsx        # Basic header component
│   │   ├── Footer.tsx        # Basic footer component
│   │   ├── Button.tsx        # Generic button component
│   │   └── index.ts          # Component exports
│   └── ui/                   # Pre-built UI components (from template)
├── hooks/                    # Custom hooks (from template)
├── store/                    # Zustand store (from template)
├── utils/                    # Utility functions (from template)
├── providers/                # App providers (from template)
└── CLAUDE.md                 # This instruction file
```

**Note**: The minimal skeleton uses only `app/` routes and `components/shared/`. Other directories contain pre-built template code ready for the code agent to implement. 
`app/_layout` is our Expo router.
`app/index` is the main page.
The Do not add src folder.
Use only `nativewind` for styling. Do not use `StyleSheet`

## 📦 Dependencies

**Note**: Do not add dependencies. use only the existing ones.

### Core Expo & React Native
- **expo**: `^53.0.13` - Expo framework core
- **react**: `19.0.0` - React library
- **react-native**: `0.79.4` - React Native framework
- **react-dom**: `19.0.0` - React DOM for web support
- **react-native-web**: `^0.20.0` - Web platform support
- **expo-router**: `^5.1.2` - File-based routing system
- **@expo/metro-runtime**: `~5.0.4` - Metro bundler runtime

### UI & Styling
- **@expo/vector-icons**: `^14.1.0` - Icon library (preferred over react-native-vector-icons)
- **native-base**: `^3.4.28` - UI component library
- **react-native-paper**: `^5.12.5` - Material Design components
- **nativewind**: `4.1.23` - Tailwind CSS for React Native
- **tailwindcss**: `^3.4.0` - Utility-first CSS framework
- **react-native-svg**: `15.9.0` - SVG support
- **react-native-vector-icons**: `^10.2.0` - Additional icon library

### Navigation & Gestures
- **react-native-gesture-handler**: `~2.21.2` - Gesture system
- **react-native-reanimated**: `~3.17.4` - Animation library
- **react-native-safe-area-context**: `5.4.0` - Safe area handling
- **react-native-screens**: `~4.5.8` - Native screen optimization

### State Management
- **zustand**: `^5.0.1` - Lightweight state management (primary)
- **@reduxjs/toolkit**: `^2.2.7` - Redux toolkit (alternative)
- **react-redux**: `^9.1.2` - React-Redux bindings
- **redux-persist**: `^6.0.0` - Redux state persistence

### API & Data Fetching
- **@tanstack/react-query**: `^5.56.2` - Server state management
- **axios**: `^1.7.7` - HTTP client

### Forms & Validation
- **react-hook-form**: `^7.53.0` - Form handling library
- **formik**: `^2.4.6` - Alternative form library
- **yup**: `^1.4.0` - Schema validation

### Storage & Security
- **@react-native-async-storage/async-storage**: `^2.2.0` - Local storage
- **expo-secure-store**: `~14.1.1` - Secure storage for sensitive data

### Media & Camera
- **expo-camera**: `~16.1.6` - Camera functionality
- **expo-image-picker**: `~16.1.1` - Image/video picker
- **expo-image**: `~2.1.1` - Optimized image component
- **expo-av**: `~15.2.3` - Audio/video playback

### Device & System
- **expo-device**: `~7.2.2` - Device information
- **expo-constants**: `~17.1.2` - App constants
- **expo-status-bar**: `~2.2.3` - Status bar control
- **expo-system-ui**: `~4.1.1` - System UI styling
- **expo-haptics**: `~14.1.1` - Haptic feedback
- **expo-font**: `~13.1.1` - Custom fonts

### Authentication & Linking
- **expo-auth-session**: `~6.1.1` - OAuth authentication
- **expo-web-browser**: `~14.1.1` - In-app browser
- **expo-linking**: `~7.1.2` - Deep linking
- **expo-crypto**: `~14.1.1` - Cryptographic functions

### Location & Notifications
- **expo-location**: `~18.0.1` - GPS/location services
- **expo-notifications**: `~0.29.12` - Push notifications

### UI Enhancements
- **@react-native-picker/picker**: `^2.11.1` - Native picker component
- **@react-native-community/datetimepicker**: `^8.4.2` - Date/time picker
- **react-native-modal**: `^13.0.1` - Enhanced modal component
- **react-native-keyboard-aware-scroll-view**: `^0.9.5` - Keyboard-aware scrolling
- **react-native-flash-message**: `^0.4.2` - Flash message notifications
- **react-native-toast-message**: `^2.2.1` - Toast notifications

### Development Dependencies
- **typescript**: `~5.8.3` - TypeScript support
- **@types/react**: `~19.0.10` - React TypeScript definitions
- **@vibeappbuilder/framewire**: `1.0.0` - Web-only visual editor framework (dev only)
- **eslint**: `^9.25.1` - JavaScript linter
- **eslint-config-expo**: `^9.2.0` - Expo ESLint configuration
- **eslint-config-prettier**: `^10.1.2` - Prettier ESLint integration
- **prettier**: `^3.2.5` - Code formatter
- **prettier-plugin-tailwindcss**: `^0.5.11` - Tailwind CSS Prettier plugin
- **@babel/core**: `^7.20.0` - Babel transpiler

## 🔐 Authentication Implementation

### Step 1: Replace app/index.tsx Logic
- **Current**: `app/index.tsx` shows placeholder content
- **Action**: Replace with conditional rendering based on auth state
- **Use**: `useAuth()` hook from `hooks/useAuth.ts` for login state
- **Pattern**: 
  ```tsx
  // In app/index.tsx
  const isAuthenticated = useAuth();
  if (!isAuthenticated) {
    router.replace('/auth'); // Redirect to auth screen
  }
  ```
## 📱 Screen Registration

### Adding New Screens with Expo Router
1. **Create route file** in `app/` directory (e.g., `app/newscreen.tsx`)
2. **File-based routing**: URL automatically becomes `/newscreen`
3. **For nested routes**: Create `app/newscreen/` directory with `_layout.tsx`
4. **For tabs**: Use `app/(tabs)/` directory structure
5. **Dynamic routes**: Use `app/[id].tsx` for dynamic parameters
6. **Update router**: Add new screen to `app/_layout.tsx` file

### Screen Structure Example
```tsx
// app/newscreen.tsx
import { View, Text } from 'react-native';

export default function NewScreen() {
  return (
    <View>
      <Text>New Screen Content</Text>
    </View>
  );
}
```

## 🔧 Dependency Usage

### Pre-installed Dependencies Available:

**State Management**:
- `useStore()` from `../store` (Zustand)
- Redux Toolkit (alternative)

**API & Data Fetching**:
- `useApi()` from `src/hooks/useApi.ts`
- TanStack React Query for caching
- Axios for HTTP requests

**Forms & Validation**:
- React Hook Form: `useForm()` from `src/hooks/useForm.ts`
- Formik (alternative)
- Yup for validation schemas

**UI Libraries**:
- NativeWind (Tailwind CSS for React Native)
- Native Base components
- React Native Paper components
- Custom UI components in `components/ui/`

**Storage**:
- AsyncStorage utilities
- Expo SecureStore for sensitive data

**Permissions**:
- `usePermissions()` from `src/hooks/usePermissions.ts`
---

## 🔧 Framewire Integration (Web Development Only)

### Overview
The template includes **@vibeappbuilder/framewire** integration for enhanced web development experience. Framewire provides visual editing, cross-frame communication, and element highlighting capabilities.

### Key Features (Web Dev Only):
- **Automatic Initialization**: Framewire auto-initializes only in development mode on web builds
- **Element Highlighting**: Visual highlighting of editable elements
- **Cross-Frame Communication**: Message passing between frames
- **State Synchronization**: Real-time state sync across components
- **Zero Production Impact**: Only loads in `__DEV__` mode on web platform

### Platform-Specific Implementation:
- **Web** (`utils/framewire.dev.web.ts`): Full framewire functionality with visual editor features
- **Native** (`utils/framewire.dev.native.ts`): No-op stubs that don't affect native builds
- **Auto-Resolution**: Metro bundler automatically resolves correct platform file

### Development Tools Available:
```typescript
// Access framewire dev tools (web only)
import { framewireDevTools } from '../utils/framewire.dev';

// Enable/disable highlighting
framewireDevTools.highlight('.my-editable-elements');
framewireDevTools.unhighlight();

// Send messages to parent frame
framewireDevTools.sendMessage('custom-event', { data: 'example' });

// Get framewire instance
const framewire = framewireDevTools.getInstance();
```

### Usage in Components:
- Add `data-framewire` attribute to elements for automatic highlighting
- Use `framewire-editable` CSS class for visual editor integration
- Framewire events logged to console in development mode

### Configuration:
- **Origin**: Automatically set to `window.location.origin`
- **Debug Mode**: Enabled in development
- **Highlighting**: Blue border (`#007acc`) with 2px thickness
- **Selectors**: `.framewire-editable` and `[data-framewire]` elements

### Important Notes:
- **Development Only**: Never loads in production builds
- **Web Only**: Zero impact on iOS/Android builds
- **Auto-Import**: Imported in `app/index.tsx` with platform resolution
- **No Layout Changes**: Doesn't modify existing components or layouts

---

## 📦 Recent Updates (December 2024)

### Build Configuration Enhancements
- **Babel Config**: Updated with enhanced NativeWind v4 support and React Native Web optimization
- **Metro Config**: Added custom resolver configuration for better module resolution
- **TypeScript**: Enhanced tsconfig with strict mode and improved path resolution
- **Package.json**: Updated dependencies for Expo 53 and React 19 compatibility

### Template Simplification
- **Streamlined Layouts**: Simplified `app/_layout.tsx` for cleaner routing structure
- **Minimal Index**: Reduced boilerplate in `app/index.tsx` for faster customization
- **Production Ready**: Optimized for both development and production builds

### NativeWind v4 Integration
- Full NativeWind v4.1.23 support with Tailwind CSS 3.4
- Platform-specific styling with web and native optimizations
- Better performance with compile-time CSS generation
- Enhanced TypeScript support for style props

---

**Next Steps**: Start with authentication implementation, then progressively add features based on specific app requirements.

**Note** Always update this document when adding new features/screens or modify existing ones.