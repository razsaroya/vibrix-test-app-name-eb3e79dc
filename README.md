# Expo AI Template

A comprehensive, production-ready Expo template designed for AI-powered app generation. This template provides a robust foundation with pre-configured dependencies, reusable components, and common patterns for building mobile and web applications.

## 🚀 Features

### ✅ Pre-configured Dependencies
- **State Management**: Zustand for simple state, Redux Toolkit for complex state
- **API & Networking**: Axios, TanStack React Query for server state
- **Forms & Validation**: React Hook Form, Formik, Yup schemas
- **UI Libraries**: Native Base, React Native Paper, custom components
- **Navigation**: Expo Router (file-based routing)
- **Storage**: AsyncStorage, Expo SecureStore for sensitive data
- **Media**: Camera, Image Picker, Audio/Video support
- **Notifications**: Expo Notifications with templates
- **Permissions**: Comprehensive permission management
- **Styling**: NativeWind (Tailwind CSS for React Native)

### 🎨 UI Components
- **Button**: Multiple variants (primary, secondary, outline, gradient)
- **Input**: Form inputs with validation states
- **Card**: Flexible card component with variants
- **Modal**: Customizable modals with different sizes
- **Avatar**: User avatars with fallbacks and badges
- **Badge**: Status badges with color variants
- **SearchBar**: Debounced search with clear functionality
- **LoadingSpinner**: Loading states with optional overlay

### 📱 Screen Templates
- **AuthScreen**: Complete authentication flow (login/register)
- **ListScreen**: Generic list view with search, refresh, pagination
- **DetailScreen**: Item detail view with actions
- **ProfileScreen**: User profile with image picker and edit modal

### 🛠 Utility Functions
- **Validation**: Pre-built Yup schemas for common forms
- **Storage**: Secure and regular storage utilities
- **Notifications**: Local and push notification management
- **Helpers**: Date formatting, string utils, device detection
- **API**: Axios configuration and React Query hooks

## 📁 Project Structure

```
/
├── app/                    # Expo Router pages
│   ├── _layout.tsx        # Root layout with providers
│   ├── index.tsx          # Home screen
│   ├── auth.tsx           # Authentication screen
│   ├── profile.tsx        # Profile screen
│   └── list.tsx           # List screen
├── components/
│   └── ui/                # Reusable UI components
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Card.tsx
│       ├── Modal.tsx
│       ├── Avatar.tsx
│       ├── Badge.tsx
│       ├── SearchBar.tsx
│       ├── LoadingSpinner.tsx
│       └── index.ts       # Barrel exports
├── hooks/                 # Custom React hooks
│   ├── useApi.ts          # API integration hooks
│   ├── useForm.ts         # Form handling hook
│   └── usePermissions.ts  # Permission management
├── screens/               # Screen components
│   ├── AuthScreen.tsx     # Login/Register screen
│   ├── ListScreen.tsx     # Generic list screen
│   ├── DetailScreen.tsx   # Item detail screen
│   └── ProfileScreen.tsx  # User profile screen
├── store/
│   └── index.ts           # Zustand store configuration
├── utils/                 # Utility functions
│   ├── validation.ts      # Yup validation schemas
│   ├── storage.ts         # Storage utilities
│   ├── notifications.ts   # Notification management
│   └── helpers.ts         # General utilities
├── providers/
│   └── AppProviders.tsx   # App-level providers
└── README.md
```

## 🏗 Architecture Patterns

### State Management
- **Zustand** for app-wide state (auth, theme, simple data)
- **React Query** for server state management
- **Local state** with useState for component-specific state

### Form Handling
- Custom `useForm` hook with Yup validation
- Pre-built validation schemas for common use cases
- Error handling and loading states

### API Integration
- Axios instance with interceptors
- React Query for caching and synchronization
- Generic hooks for CRUD operations

### Storage Strategy
- AsyncStorage for non-sensitive data
- SecureStore for tokens and sensitive information
- Cache management with TTL support

## 🎯 Usage for AI Agents

This template is designed to be easily customizable by AI code agents:

### 1. Component Customization
```tsx
// AI can easily modify component props and styling
<Button
  title="Custom Action"
  variant="gradient"
  onPress={() => handleAction()}
  fullWidth
/>
```

### 2. Screen Generation
```tsx
// AI can use screen templates and modify them
<ListScreen
  title="Products"
  endpoint="/api/products"
  onItemPress={(item) => router.push(`/product/${item.id}`)}
  renderItem={CustomProductItem}
/>
```

### 3. API Integration
```tsx
// AI can easily create new API hooks
const { data, isLoading } = useApiQuery(
  'products',
  '/api/products',
  { enabled: true }
);
```

### 4. Form Creation
```tsx
// AI can generate forms with validation
const form = useForm({
  initialValues: { name: '', email: '' },
  validationSchema: contactSchema,
  onSubmit: handleSubmit,
});
```

## 📦 Dependencies

### Core Dependencies
```json
{
  "@expo/vector-icons": "^14.1.0",
  "@tanstack/react-query": "^5.56.2",
  "axios": "^1.7.7",
  "expo": "^53.0.13",
  "expo-router": "^5.1.1",
  "formik": "^2.4.6",
  "native-base": "^3.4.28",
  "react-hook-form": "^7.53.0",
  "react-native-paper": "^5.12.5",
  "yup": "^1.4.0",
  "zustand": "^5.0.1"
}
```

### Expo Modules
```json
{
  "expo-auth-session": "~6.1.1",
  "expo-camera": "~16.1.6",
  "expo-image-picker": "~16.1.1",
  "expo-location": "~18.0.1",
  "expo-notifications": "~0.29.12",
  "expo-secure-store": "~14.1.1"
}
```

### UI & Styling
```json
{
  "nativewind": "latest",
  "react-native-gesture-handler": "~2.21.2",
  "react-native-paper": "^5.12.5",
  "react-native-svg": "15.9.0",
  "react-native-vector-icons": "^10.2.0"
}
```

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm start
   ```

3. **Run on specific platform**:
   ```bash
   npm run ios     # iOS
   npm run android # Android
   npm run web     # Web
   ```

## 🎨 Customization Guide

### Adding New Components
1. Create component in `components/ui/`
2. Add to `components/ui/index.ts` for easy imports
3. Follow existing patterns for styling and props

### Creating New Screens
1. Use existing screen templates as starting points
2. Add routing in `app/` directory
3. Update navigation in `_layout.tsx`

### API Integration
1. Configure base URL in `hooks/useApi.ts`
2. Create specific API hooks using `useApiQuery` and `useApiMutation`
3. Handle authentication and error states

### State Management
1. Add new state slices to Zustand store
2. Use React Query for server state
3. Keep component state local when possible

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_API_URL=https://your-api-endpoint.com
EXPO_PUBLIC_APP_NAME=Your App Name
```

## 📱 Supported Platforms

- ✅ iOS
- ✅ Android
- ✅ Web
- ✅ React Native CLI (with Expo modules)

## 🤝 Contributing

This template is designed to be a comprehensive starting point. Contributions are welcome to add more patterns, components, and utilities that would be useful for AI-powered app generation.

## 📄 License

MIT License - feel free to use this template for any purpose.

---

**Note**: This template includes many dependencies to provide maximum flexibility. In production, you may want to remove unused dependencies to reduce bundle size.
