import React from 'react';
import { View, Text } from 'react-native';

interface FooterProps {
  text?: string;
}

export const Footer: React.FC<FooterProps> = ({ text = '© 2024 App' }) => {
  return (
    <View className="h-10 bg-gray-100 justify-center items-center border-t border-gray-200">
      <Text className="text-xs text-gray-500">{text}</Text>
    </View>
  );
};


