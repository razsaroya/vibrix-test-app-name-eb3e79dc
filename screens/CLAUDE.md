# Screens Documentation

This folder contains all screen components for the Expo AI app template. Each screen represents a complete page/view in the application with specific functionality and integrations.

## Component Relationships & Dependencies

### AuthScreen.tsx
**Purpose**: Authentication (login/register) screen with form validation

**Components Used:**
- `Button` from `../components/ui/Button`
- `Input` from `../components/ui/Input`
- `Card` from `../components/ui/Card`

**Hooks Used:**
- `useForm` from `../hooks/useForm` - Custom form handling with validation
- `useStore` from `../store` - Global state management (Zustand)

**Utils Used:**
- `Yup` validation library with custom schemas:
  - `loginSchema` - Email and password validation
  - `registerSchema` - Full registration form validation

**React Native Components:**
- `View`, `Text`, `ScrollView`, `KeyboardAvoidingView`, `Platform`
- `SafeAreaView` from `react-native-safe-area-context`

**Key Features:**
- Form validation with real-time feedback
- Toggle between login/register modes
- Keyboard-aware scrolling
- Safe area handling

---

### DetailScreen.tsx
**Purpose**: Generic detail view screen for displaying item details with CRUD operations

**Components Used:**
- `Card` from `../components/ui/Card`
- `Button` from `../components/ui/Button`
- `LoadingSpinner` from `../components/ui/LoadingSpinner`
- `Modal` from `../components/ui/Modal`

**Hooks Used:**
- `useApiQuery` from `../hooks/useApi` - Fetching item details
- `useApiMutation` from `../hooks/useApi` - Delete operations

**External Libraries:**
- `@expo/vector-icons` (Ionicons) - UI icons
- `Share` from React Native - Native sharing functionality

**Props Interface:**
- `DetailScreenProps` - Flexible configuration for different item types
- `DetailItem` - Type definition for item data structure

**Key Features:**
- Generic/reusable for any data type
- Built-in loading states
- Share functionality
- Edit/delete actions
- Custom content rendering support

---

### ListScreen.tsx
**Purpose**: Generic list view screen with search, pagination, and item management

**Components Used:**
- `Card` from `../components/ui/Card`
- `Input` from `../components/ui/Input`
- `Button` from `../components/ui/Button`
- `LoadingSpinner` from `../components/ui/LoadingSpinner`

**Hooks Used:**
- `useApiQuery` from `../hooks/useApi` - Data fetching with search/pagination
- `useState`, `useCallback` from React

**React Native Components:**
- `FlatList` - Optimized list rendering
- `RefreshControl` - Pull-to-refresh functionality
- `TouchableOpacity` - Interactive list items

**Props Interface:**
- `ListScreenProps` - Configurable list behavior
- `ListItem` - Type definition for list item data

**Key Features:**
- Search functionality
- Pull-to-refresh
- Custom item rendering
- Add new item button
- Empty state handling
- Optimized performance with FlatList

---

### ProfileScreen.tsx
**Purpose**: User profile management with avatar upload and form editing

**Components Used:**
- `Avatar`, `Button`, `Card`, `Input`, `Modal` from `../components/ui`

**Hooks Used:**
- `useForm` from `../hooks/useForm` - Profile form handling
- `useStore` from `../store` - User state management

**Utils Used:**
- `profileSchema` from `../utils/validation` - Profile validation rules
- `HapticUtils` from `../utils/helpers` - Haptic feedback

**External Libraries:**
- `expo-image-picker` - Avatar image selection
- `@expo/vector-icons` (Ionicons) - UI icons

**Key Features:**
- Avatar image upload
- Profile form editing with validation
- Haptic feedback integration
- Modal-based editing interface
- Integration with global user state

---

### HomeScreen.tsx
**Purpose**: Main landing screen (currently placeholder)

**Components Used:**
- `Header` from `../components/shared`
- `Footer` from `../components/shared`

**Key Features:**
- Simple placeholder implementation
- Shared header/footer layout
- Ready for main content implementation

---

### SettingsScreen.tsx
**Purpose**: App settings screen (currently placeholder)

**Components Used:**
- `Header` from `../components/shared`
- `Footer` from `../components/shared`

**Key Features:**
- Simple placeholder implementation
- Shared header/footer layout
- Ready for settings options implementation

---

## Common Patterns Across Screens

### State Management
- **AuthScreen**: Uses Zustand store for authentication state
- **ProfileScreen**: Uses Zustand store for user data
- **DetailScreen & ListScreen**: Use React Query for server state

### Form Handling
- **AuthScreen**: Custom `useForm` hook with Yup validation
- **ProfileScreen**: Custom `useForm` hook with validation schemas

### API Integration
- **DetailScreen**: `useApiQuery` for fetching, `useApiMutation` for operations
- **ListScreen**: `useApiQuery` with search and pagination support

### UI Consistency
- All screens use components from `../components/ui/` for consistency
- SafeAreaView used across complex screens
- Consistent loading states and error handling

### Accessibility & UX
- Keyboard-aware interfaces where needed
- Haptic feedback (ProfileScreen)
- Pull-to-refresh patterns
- Native sharing integration

## Implementation Notes

1. **Generic Components**: DetailScreen and ListScreen are designed to be reusable across different data types
2. **Type Safety**: All screens use TypeScript interfaces for props and data structures
3. **Performance**: FlatList used for efficient list rendering
4. **Error Handling**: Built into API hooks and form validation
5. **Responsive Design**: Components adapt to different screen sizes

## Next Steps for Development
Always update the screens documentation when you add new screens or modify existing ones.