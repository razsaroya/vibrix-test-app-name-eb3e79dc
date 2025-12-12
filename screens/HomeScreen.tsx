import React from 'react';
import { View, Text } from 'react-native';
import { Header, Footer } from '../components/shared';

export const HomeScreen: React.FC = () => {
  return (
    <View className="flex-1 bg-white">
      <Header title="Home" />
      <View className="flex-1 justify-center items-center px-5 py-5">
        <Text className="text-xl font-semibold text-gray-800 mb-2">Home Screen Placeholder</Text>
        <Text className="text-sm text-gray-500 text-center">Replace with main app content</Text>
      </View>
      <Footer />
    </View>
  );
};


