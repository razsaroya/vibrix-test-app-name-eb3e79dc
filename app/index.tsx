import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckCircle, Circle, Trash2, Plus } from 'lucide-react-native';
import { useStore } from '../store';
import { Modal } from '../components/ui/Modal';
import { Card } from '../components/ui/Card';
import '../global.css';
import '../utils/framewire.dev';

export default function HomeScreen() {
  const { tasks, addTask, deleteTask, toggleTaskComplete, filter, setFilter } = useStore();
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [undoTimeout, setUndoTimeout] = useState<NodeJS.Timeout | null>(null);

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  // Sort tasks: pending first, then completed
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.completed === b.completed) return 0;
    return a.completed ? 1 : -1;
  });

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      addTask({
        title: newTaskTitle.trim(),
        description: newTaskDescription.trim(),
        categoryId: '1', // Default category
        completed: false
      });
      setNewTaskTitle('');
      setNewTaskDescription('');
      setIsAddModalVisible(false);
    }
  };

  const handleDeleteTask = (id: string) => {
    setDeleteConfirmId(id);

    // Auto-delete after 3 seconds if not undone
    const timeout = setTimeout(() => {
      deleteTask(id);
      setDeleteConfirmId(null);
    }, 3000);

    setUndoTimeout(timeout);
  };

  const handleUndoDelete = () => {
    if (undoTimeout) {
      clearTimeout(undoTimeout);
      setUndoTimeout(null);
    }
    setDeleteConfirmId(null);
  };

  const confirmDelete = (id: string) => {
    if (undoTimeout) {
      clearTimeout(undoTimeout);
      setUndoTimeout(null);
    }
    deleteTask(id);
    setDeleteConfirmId(null);
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.filter((t) => !t.completed).length;

  // Clear delete confirmation when filter changes
  React.useEffect(() => {
    if (deleteConfirmId) {
      handleUndoDelete();
    }
  }, [filter]);

  return (
    <SafeAreaView className="flex-1 bg-blue-50">
      <View className="flex-1 bg-white">
        {/* Header */}
        <View className="px-6 pt-6 pb-4 bg-white border-b border-gray-100">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-3xl text-gray-900 not-italic font-bold no-underline">My Tasks</Text>
              <Text className="text-gray-500 mt-1 text-[19px]">
                {pendingCount} pending, {completedCount} completed
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setIsAddModalVisible(true)}
              className="bg-blue-600 rounded-full p-4 shadow-lg"
              style={{ elevation: 5 }}>
              <Plus size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* Filter Tabs */}
          <View className="flex-row gap-2">
            <TouchableOpacity
              onPress={() => setFilter('all')}
              className={`px-4 py-2 rounded-full ${
              filter === 'all' ? 'bg-blue-600' : 'bg-gray-100'}`
              }>
              <Text
                className={`font-semibold ${
                filter === 'all' ? 'text-white' : 'text-gray-600'}`
                }>
                All ({tasks.length})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setFilter('pending')}
              className={`px-4 py-2 rounded-full ${
              filter === 'pending' ? 'bg-blue-600' : 'bg-gray-100'}`
              }>
              <Text
                className={`font-semibold ${
                filter === 'pending' ? 'text-white' : 'text-gray-600'}`
                }>
                Pending ({pendingCount})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setFilter('completed')}
              className={`px-4 py-2 rounded-full ${
              filter === 'completed' ? 'bg-blue-600' : 'bg-gray-100'}`
              }>
              <Text
                className={`font-semibold ${
                filter === 'completed' ? 'text-white' : 'text-gray-600'}`
                }>
                Done ({completedCount})
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Task List */}
        <ScrollView className="flex-1 px-6 pt-4">
          {sortedTasks.length === 0 ?
          <View className="flex-1 items-center justify-center py-20">
              <View className="bg-gray-100 rounded-full p-6 mb-4">
                <CheckCircle size={48} color="#9CA3AF" />
              </View>
              <Text className="text-xl font-semibold text-gray-400 mb-2">
                No tasks yet
              </Text>
              <Text className="text-gray-400 text-center">
                Tap the + button to add your first task
              </Text>
            </View> :

          <View className="pb-6">
              {sortedTasks.map((task) =>
            <Card
              key={task.id}
              variant="elevated"
              padding="none"
              margin="none"
              style={{ marginBottom: 12 }}>
                  {deleteConfirmId === task.id ?
              // Delete Confirmation UI
              <View className="p-4 bg-red-50 flex-row items-center justify-between">
                      <View className="flex-1">
                        <Text className="text-red-800 font-semibold mb-1">
                          Delete this task?
                        </Text>
                        <Text className="text-red-600 text-sm">
                          This action cannot be undone
                        </Text>
                      </View>
                      <View className="flex-row gap-2">
                        <TouchableOpacity
                    onPress={handleUndoDelete}
                    className="bg-gray-200 px-4 py-2 rounded-lg">
                          <Text className="text-gray-700 font-semibold">Undo</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                    onPress={() => confirmDelete(task.id)}
                    className="bg-red-600 px-4 py-2 rounded-lg">
                          <Text className="text-white font-semibold">Delete</Text>
                        </TouchableOpacity>
                      </View>
                    </View> :

              // Normal Task UI
              <View className="flex-row items-center p-4">
                      {/* Checkbox */}
                      <TouchableOpacity
                  onPress={() => toggleTaskComplete(task.id)}
                  className="mr-3">
                        {task.completed ?
                  <CheckCircle size={28} color="#10B981" strokeWidth={2} /> :

                  <Circle size={28} color="#9CA3AF" strokeWidth={2} />
                  }
                      </TouchableOpacity>

                      {/* Task Content */}
                      <View className="flex-1">
                        <Text
                    className="text-[#2e8454] text-xl">




                          {task.title}
                        </Text>
                        {task.description &&
                  <Text
                    className="font-extrabold">


                            {task.description}
                          </Text>
                  }
                      </View>

                      {/* Delete Button */}
                      <TouchableOpacity
                  onPress={() => handleDeleteTask(task.id)}
                  className="ml-3 p-2 bg-red-50 rounded-lg">
                        <Trash2 size={20} color="#EF4444" />
                      </TouchableOpacity>
                    </View>
              }
                </Card>
            )}
            </View>
          }
        </ScrollView>

        {/* Add Task Modal */}
        <Modal
          visible={isAddModalVisible}
          onClose={() => {
            setIsAddModalVisible(false);
            setNewTaskTitle('');
            setNewTaskDescription('');
          }}
          title="Add New Task"
          size="md">
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View>
            <View className="mb-4">
              <Text className="text-sm font-semibold text-gray-700 mb-2">
                Task Title *
              </Text>
              <TextInput
                  className="bg-gray-100 rounded-lg px-4 py-3 text-base"
                  placeholder="Enter task title"
                  value={newTaskTitle}
                  onChangeText={setNewTaskTitle}
                  onSubmitEditing={handleAddTask}
                  returnKeyType="done"
                  autoFocus
                  placeholderTextColor="#9CA3AF" />

            </View>

            <View className="mb-6">
              <Text className="text-sm font-semibold text-gray-700 mb-2">
                Description (Optional)
              </Text>
              <TextInput
                  className="bg-gray-100 rounded-lg px-4 py-3 text-base"
                  placeholder="Add more details..."
                  value={newTaskDescription}
                  onChangeText={setNewTaskDescription}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                  placeholderTextColor="#9CA3AF" />

            </View>

            <View className="flex-row gap-3">
              <TouchableOpacity
                  onPress={() => {
                    setIsAddModalVisible(false);
                    setNewTaskTitle('');
                    setNewTaskDescription('');
                  }}
                  className="flex-1 bg-gray-200 py-3 rounded-lg items-center">
                <Text className="text-gray-700 font-semibold text-base">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                  onPress={handleAddTask}
                  disabled={!newTaskTitle.trim()}
                  className={`flex-1 py-3 rounded-lg items-center ${
                  newTaskTitle.trim() ? 'bg-blue-600' : 'bg-gray-300'}`
                  }>
                <Text className="text-white font-semibold text-base">Add Task</Text>
              </TouchableOpacity>
            </View>
          </View>
          </TouchableWithoutFeedback>
        </Modal>
      </View>
    </SafeAreaView>);

}