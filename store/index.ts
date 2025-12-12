// Zustand store for simple state management
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  token?: string;
  phone?: string;
  bio?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  deadline?: Date;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;

  // UI state
  theme: 'light' | 'dark';
  loading: boolean;

  // Todo state
  tasks: Task[];
  categories: Category[];
  filter: 'all' | 'completed' | 'pending' | string; // string for category filter

  // Generic data state
  data: Record<string, any>;

  // Actions
  setUser: (user: User | null) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setLoading: (loading: boolean) => void;
  setData: (key: string, value: any) => void;
  clearData: () => void;
  logout: () => void;

  // Todo actions
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskComplete: (id: string) => void;
  addCategory: (category: Omit<Category, 'id' | 'createdAt'>) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  setFilter: (filter: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      theme: 'light',
      loading: false,
      data: {},
      tasks: [
        {
          id: '1',
          title: 'Welcome to Task Manager!',
          description: 'This is a sample task. Tap the checkbox to mark it as complete.',
          categoryId: '1',
          completed: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          title: 'Try adding a new task',
          description: 'Tap the + button in the top right to create your own task.',
          categoryId: '1',
          completed: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '3',
          title: 'Delete tasks you don\'t need',
          description: 'Tap the trash icon to remove a task. You\'ll get a chance to undo!',
          categoryId: '1',
          completed: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      categories: [
        {
          id: '1',
          name: 'Personal',
          color: '#3B82F6',
          createdAt: new Date(),
        },
        {
          id: '2',
          name: 'Work',
          color: '#10B981',
          createdAt: new Date(),
        },
        {
          id: '3',
          name: 'Shopping',
          color: '#F59E0B',
          createdAt: new Date(),
        },
      ],
      filter: 'all',

      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setTheme: (theme) => set({ theme }),
      setLoading: (loading) => set({ loading }),
      setData: (key, value) =>
        set((state) => ({
          data: { ...state.data, [key]: value },
        })),
      clearData: () => set({ data: {} }),
      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
          data: {},
        }),

      // Todo actions
      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...updates, updatedAt: new Date() }
              : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      toggleTaskComplete: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, completed: !task.completed, updatedAt: new Date() }
              : task
          ),
        }));
      },

      addCategory: (categoryData) => {
        const newCategory: Category = {
          ...categoryData,
          id: Date.now().toString(),
          createdAt: new Date(),
        };
        set((state) => ({
          categories: [...state.categories, newCategory],
        }));
      },

      updateCategory: (id, updates) => {
        set((state) => ({
          categories: state.categories.map((category) =>
            category.id === id ? { ...category, ...updates } : category
          ),
        }));
      },

      deleteCategory: (id) => {
        set((state) => ({
          categories: state.categories.filter((category) => category.id !== id),
          tasks: state.tasks.filter((task) => task.categoryId !== id),
        }));
      },

      setFilter: (filter) => set({ filter }),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        theme: state.theme,
        data: state.data,
        tasks: state.tasks,
        categories: state.categories,
        filter: state.filter,
      }),
    }
  )
);
