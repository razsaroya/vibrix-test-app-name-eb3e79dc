import React from 'react';
import { View, TouchableOpacity, ViewStyle } from 'react-native';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  margin?: 'none' | 'sm' | 'md' | 'lg';
  onPress?: () => void;
  style?: ViewStyle;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  margin = 'none',
  onPress,
  style,
}) => {
  const getCardClasses = () => {
    const baseClasses = 'bg-white rounded-lg';

    const variantClasses = {
      default: '',
      elevated: 'shadow-md elevation-3',
      outlined: 'border border-gray-200',
    };

    const paddingClasses = {
      none: '',
      sm: 'p-2',
      md: 'p-4',
      lg: 'p-6',
    };

    const marginClasses = {
      none: '',
      sm: 'm-2',
      md: 'm-4',
      lg: 'm-6',
    };

    return `${baseClasses} ${variantClasses[variant]} ${paddingClasses[padding]} ${marginClasses[margin]}`;
  };

  if (onPress) {
    return (
      <TouchableOpacity
        className={getCardClasses()}
        onPress={onPress}
        activeOpacity={0.7}
        style={style}>
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View className={getCardClasses()} style={style}>
      {children}
    </View>
  );
};
