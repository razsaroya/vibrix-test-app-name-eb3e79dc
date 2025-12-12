import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { useApiQuery } from '../hooks/useApi';

export interface ListItem {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  createdAt: string;
  [key: string]: any;
}

export interface ListScreenProps {
  title?: string;
  searchPlaceholder?: string;
  endpoint: string;
  onItemPress?: (item: ListItem) => void;
  onAddPress?: () => void;
  renderItem?: ListRenderItem<ListItem>;
  emptyMessage?: string;
  showSearch?: boolean;
  showAddButton?: boolean;
}

export const ListScreen: React.FC<ListScreenProps> = ({
  title = 'Items',
  searchPlaceholder = 'Search items...',
  endpoint,
  onItemPress,
  onAddPress,
  renderItem,
  emptyMessage = 'No items found',
  showSearch = true,
  showAddButton = true,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: items = [],
    isLoading,
    refetch,
  } = useApiQuery<ListItem[]>(
    ['items', endpoint, searchQuery],
    `${endpoint}?search=${searchQuery}`
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const defaultRenderItem: ListRenderItem<ListItem> = ({ item }) => (
    <Card variant="outlined" margin="sm" onPress={() => onItemPress?.(item)}>
      <View className="flex-row items-center">
        {item.imageUrl && <View className="mr-4 h-12 w-12 rounded-lg bg-gray-200" />}
        <View className="flex-1">
          <Text className="mb-1 font-semibold text-gray-900">{item.title}</Text>
          {item.description && (
            <Text className="text-sm text-gray-600" numberOfLines={2}>
              {item.description}
            </Text>
          )}
          <Text className="mt-1 text-xs text-gray-400">
            {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#666" />
      </View>
    </Card>
  );

  const renderEmptyComponent = () => (
    <View className="flex-1 items-center justify-center py-12">
      <Ionicons name="document-outline" size={64} color="#CBD5E1" />
      <Text className="mt-4 text-center text-lg text-gray-500">{emptyMessage}</Text>
      {showAddButton && onAddPress && (
        <Button
          title="Add First Item"
          onPress={onAddPress}
          variant="outline"
          style={{ marginTop: 16 }}
        />
      )}
    </View>
  );

  if (isLoading && !refreshing) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <LoadingSpinner text="Loading items..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
          <Text className="text-xl font-bold text-gray-900">{title}</Text>
          {showAddButton && onAddPress && (
            <TouchableOpacity onPress={onAddPress}>
              <Ionicons name="add" size={24} color="#3B82F6" />
            </TouchableOpacity>
          )}
        </View>

        {/* Search */}
        {showSearch && (
          <View className="border-b border-gray-200 bg-white px-4 py-3">
            <Input
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChangeText={setSearchQuery}
              leftIcon="search"
              variant="outlined"
            />
          </View>
        )}

        {/* List */}
        <FlatList
          data={filteredItems}
          renderItem={renderItem || defaultRenderItem}
          keyExtractor={(item) => item.id}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={renderEmptyComponent}
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};
