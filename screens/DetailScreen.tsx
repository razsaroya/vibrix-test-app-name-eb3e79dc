import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { Modal } from '../components/ui/Modal';
import { useApiQuery, useApiMutation } from '../hooks/useApi';

export interface DetailItem {
  id: string;
  title: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

export interface DetailScreenProps {
  id: string;
  endpoint: string;
  title?: string;
  onEdit?: (item: DetailItem) => void;
  onDelete?: (id: string) => void;
  onBack?: () => void;
  renderContent?: (item: DetailItem) => React.ReactNode;
  showActions?: boolean;
}

export const DetailScreen: React.FC<DetailScreenProps> = ({
  id,
  endpoint,
  title = 'Details',
  onEdit,
  onDelete,
  onBack,
  renderContent,
  showActions = true,
}) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const {
    data: item,
    isLoading,
    error,
  } = useApiQuery<DetailItem>(['item', id], `${endpoint}/${id}`);

  const deleteMutation = useApiMutation(`${endpoint}/${id}`, 'delete', {
    onSuccess: () => {
      setShowDeleteModal(false);
      onDelete?.(id);
    },
  });

  const handleShare = async () => {
    if (!item) return;

    try {
      await Share.share({
        message: `Check out this item: ${item.title}\n${item.description || ''}`,
        title: item.title,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleDelete = () => {
    deleteMutation.mutate(undefined);
  };

  const defaultRenderContent = (item: any) => (
    <View>
      <Text className="mb-4 text-2xl font-bold text-gray-900">{item.title}</Text>

      {item.description && (
        <Text className="mb-6 text-base leading-6 text-gray-700">{item.description}</Text>
      )}

      {item.imageUrl && <View className="mb-6 h-48 w-full rounded-lg bg-gray-200" />}

      <View className="space-y-3">
        {Object.entries(item).map(([key, value]) => {
          if (['id', 'title', 'description', 'imageUrl'].includes(key)) {
            return null;
          }

          return (
            <View key={key} className="flex-row justify-between border-b border-gray-100 py-3">
              <Text className="font-medium capitalize text-gray-600">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </Text>
              <Text className="ml-4 flex-1 text-right text-gray-900">
                {typeof value === 'object' ? JSON.stringify(value) : String(value)}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <LoadingSpinner text="Loading details..." />
      </SafeAreaView>
    );
  }

  if (error || !item) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="flex-1 items-center justify-center px-6">
          <Ionicons name="alert-circle-outline" size={64} color="#EF4444" />
          <Text className="mt-4 text-center text-xl font-semibold text-gray-900">
            Error Loading Details
          </Text>
          <Text className="mt-2 text-center text-gray-600">
            Unable to load the requested item. Please try again.
          </Text>
          {onBack && (
            <Button title="Go Back" onPress={onBack} variant="outline" style={{ marginTop: 16 }} />
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
          <View className="flex-row items-center">
            {onBack && (
              <TouchableOpacity onPress={onBack} className="mr-3">
                <Ionicons name="arrow-back" size={24} color="#3B82F6" />
              </TouchableOpacity>
            )}
            <Text className="text-xl font-bold text-gray-900">{title}</Text>
          </View>

          <View className="flex-row">
            <TouchableOpacity onPress={handleShare} className="mr-3">
              <Ionicons name="share-outline" size={24} color="#3B82F6" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <Card margin="md" padding="lg" variant="elevated">
            {renderContent ? renderContent(item) : defaultRenderContent(item)}
          </Card>
        </ScrollView>

        {/* Actions */}
        {showActions && (onEdit || onDelete) && (
          <View className="border-t border-gray-200 bg-white px-4 py-4">
            <View className="flex-row space-x-3">
              {onEdit && (
                <Button
                  title="Edit"
                  onPress={() => onEdit(item)}
                  variant="outline"
                  leftIcon={<Ionicons name="pencil" size={18} color="#3B82F6" />}
                  style={{ flex: 1 }}
                />
              )}
              {onDelete && (
                <Button
                  title="Delete"
                  onPress={() => setShowDeleteModal(true)}
                  variant="outline"
                  leftIcon={<Ionicons name="trash" size={18} color="#EF4444" />}
                  style={{ flex: 1, borderColor: '#EF4444' }}
                  textStyle={{ color: '#EF4444' }}
                />
              )}
            </View>
          </View>
        )}
      </View>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Confirm Delete">
        <Text className="mb-6 text-gray-700">
          Are you sure you want to delete this item? This action cannot be undone.
        </Text>
        <View className="flex-row space-x-3">
          <Button
            title="Cancel"
            onPress={() => setShowDeleteModal(false)}
            variant="outline"
            style={{ flex: 1 }}
          />
          <Button
            title="Delete"
            onPress={handleDelete}
            loading={deleteMutation.isPending}
            style={{ flex: 1, backgroundColor: '#EF4444' }}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};
