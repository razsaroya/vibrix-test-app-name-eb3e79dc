# Framewire Setup for Template

This document explains how to properly set up framewire integration when using this template in the VibeAppBuilder monorepo.

## Current Status

By default, the template uses `utils/framewire.dev.web.ts` which provides a safe fallback without actual framewire functionality. This prevents build errors when the framewire package is not available.

## Option 1: Build and Link Framewire Package (Recommended)

### Step 1: Build the Framewire Package
```bash
# From the root of the monorepo
cd packages/framewire
yarn build
```

### Step 2: Link the Package Locally
```bash
# From the template directory
cd packages/templates/app
yarn add @vibeappbuilder/framewire@file:../../framewire
```

### Step 3: Switch to Full Integration
Replace the import in `app/index.tsx`:
```typescript
// Change from:
import '../utils/framewire.dev';

// To:
import '../utils/framewire.integration';
```

### Step 4: Verify Installation
```bash
# Check that the package is linked
ls -la node_modules/@vibeappbuilder/framewire
```

## Option 2: Use Yarn Workspaces (Alternative)

### Update Template's package.json
Change the framewire reference from devDependencies to:
```json
{
  "dependencies": {
    "@vibeappbuilder/framewire": "workspace:*"
  }
}
```

Then run:
```bash
# From the root of the monorepo
yarn install
```

## Option 3: Remove Framewire Integration

If you don't need framewire features, simply:

### Step 1: Remove the Import
In `app/index.tsx`, remove:
```typescript
import '../utils/framewire.dev';
```

### Step 2: Remove the Dependency
In `package.json`, remove:
```json
"@vibeappbuilder/framewire": "1.0.0"
```

## Current Behavior

The current implementation includes graceful fallback:
- ✅ **Package Available**: Framewire initializes with full features
- ✅ **Package Missing**: Logs informational message and continues without error
- ✅ **Production**: Never loads regardless of package availability
- ✅ **Native**: Never loads, uses no-op stubs

## Verification

After setup, check the browser console in development mode:
- **Success**: `[Framewire] Successfully initialized for web development`
- **Not Available**: `[Framewire] Package not available in this environment`
- **Error**: Check console for specific error messages

## Benefits of Each Option

### Option 1 (File Link)
- ✅ Simple setup
- ✅ Uses built package
- ✅ Easy to update

### Option 2 (Workspace)
- ✅ Automatic dependency resolution
- ✅ Monorepo integration
- ✅ Version consistency

### Option 3 (Remove)
- ✅ Minimal bundle size
- ✅ No dependencies
- ✅ Fastest build times