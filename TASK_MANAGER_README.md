# Task Manager App

A clean, straightforward task management application that empowers users to quickly add, remove, and mark tasks as completed, promoting simplicity and ease of use.

## Features

### ✅ Core Features (All Implemented)

1. **Task Addition**
   - Quick task creation with a simple modal interface
   - Add task title (required) and optional description
   - Instant feedback with form validation
   - Auto-focus on title field for faster input

2. **Task Completion**
   - One-tap checkbox to mark tasks as complete/incomplete
   - Visual feedback with checkmark icon and strikethrough text
   - Completed tasks are automatically sorted to the bottom

3. **Task Removal**
   - Easy delete with trash icon button
   - Confirmation dialog with undo option
   - 3-second auto-delete timer with visual feedback
   - Prevents accidental deletions

4. **Task Filtering**
   - Filter by All, Pending, or Completed tasks
   - Real-time task count for each filter
   - Smooth transitions between filter states

5. **Smart UI/UX**
   - Empty state with helpful guidance
   - Task counter showing pending and completed counts
   - Responsive design that works on all screen sizes
   - Clean, modern interface with intuitive controls

## App Structure

### Main Screen (`/app/index.tsx`)
The homepage displays:
- **Header Section**: App title, task counters, and add button
- **Filter Tabs**: Quick access to All, Pending, and Completed views
- **Task List**: Scrollable list of tasks with completion and delete actions
- **Empty State**: Helpful message when no tasks match the current filter

### Add Task Modal
- Minimalist input interface
- Title field (required)
- Description field (optional)
- Cancel and Add buttons
- Doesn't navigate away from main view

### Delete Confirmation
- Inline confirmation UI replaces task card
- Shows warning message
- Undo button to cancel deletion
- Confirm button to proceed
- Auto-deletes after 3 seconds if no action taken

## Technical Implementation

### State Management
- Uses Zustand store (`/store/index.ts`)
- Persistent storage with AsyncStorage
- Task state includes: id, title, description, categoryId, completed, timestamps

### UI Components
- Custom UI components from `/components/ui/`
- Card component for task items
- Modal component for add task dialog
- Lucide React Native icons for visual elements

### Key Functions

#### `handleAddTask()`
Creates a new task with title and optional description, then closes the modal.

#### `handleDeleteTask(id)`
Initiates delete confirmation with 3-second undo timer.

#### `handleUndoDelete()`
Cancels pending deletion and clears the timer.

#### `confirmDelete(id)`
Immediately deletes the task and clears the timer.

#### `toggleTaskComplete(id)`
Toggles task completion status with visual feedback.

## User Flow

1. **First Launch**: User sees sample tasks with helpful instructions
2. **Add Task**: Tap + button → Enter title → Optionally add description → Tap "Add Task"
3. **Complete Task**: Tap checkbox next to task → Task moves to bottom with strikethrough
4. **Delete Task**: Tap trash icon → Confirmation appears → Choose "Delete" or "Undo"
5. **Filter Tasks**: Tap filter tabs to view All, Pending, or Completed tasks

## Design Decisions

### Simplicity First
- No complex navigation or multiple screens
- All actions accessible from main screen
- Minimal clicks to complete any action

### Safety Features
- Delete confirmation prevents accidents
- Undo option provides safety net
- Visual feedback for all actions

### Visual Hierarchy
- Pending tasks shown first
- Completed tasks visually de-emphasized
- Clear separation between task states

### Responsive Design
- Works on phones, tablets, and web
- Touch-friendly tap targets
- Scrollable content for long task lists

## Sample Tasks

The app includes 3 sample tasks on first launch:
1. Welcome message explaining the app
2. Instructions to add a new task
3. Instructions to delete tasks

These can be deleted or completed like any other task.

## Future Enhancement Ideas

While the current app is fully functional and meets all requirements, potential enhancements could include:
- Task editing capability
- Due dates and reminders
- Task categories/tags
- Task priority levels
- Search functionality
- Task reordering (drag and drop)
- Dark mode support
- Task statistics and insights

## Technologies Used

- **React Native** with Expo
- **TypeScript** for type safety
- **Zustand** for state management
- **NativeWind** for styling
- **Lucide React Native** for icons
- **AsyncStorage** for data persistence

## Getting Started

The app is ready to use immediately. Simply:
1. Launch the app
2. Start adding your tasks
3. Mark them complete as you finish
4. Delete tasks you no longer need

No setup, no configuration, no complexity - just simple task management!
