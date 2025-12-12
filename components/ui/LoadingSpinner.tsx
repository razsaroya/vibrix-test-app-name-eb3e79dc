import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

export interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  text?: string;
  overlay?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  color = '#3B82F6',
  text,
  overlay = false,
}) => {
  const containerClasses = overlay
    ? 'absolute inset-0 bg-black bg-opacity-50 flex-1 items-center justify-center z-50'
    : 'flex-1 items-center justify-center py-8';

  return (
    <View className={containerClasses}>
      <ActivityIndicator size={size} color={color} />
      {text && <Text className="mt-4 text-center text-gray-600">{text}</Text>}
    </View>
  );
};
