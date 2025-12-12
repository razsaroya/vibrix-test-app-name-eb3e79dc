import React from 'react';
import { View, Text } from 'react-native';

interface HeaderProps {
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title = 'App' }) => {
  return (
    <View className="h-15 bg-gray-100 justify-center items-center border-b border-gray-200">
      <Text className="text-lg font-semibold text-gray-800">{title}</Text>
    </View>
  );
};


