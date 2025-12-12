import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  style,
  textStyle,
}) => {
  const getVariantClasses = () => {
    const variants = {
      default: 'bg-gray-100 text-gray-800',
      success: 'bg-green-100 text-green-800',
      warning: 'bg-yellow-100 text-yellow-800',
      error: 'bg-red-100 text-red-800',
      info: 'bg-blue-100 text-blue-800',
      outline: 'bg-transparent border border-gray-300 text-gray-700',
    };
    return variants[variant];
  };

  const getSizeClasses = () => {
    const sizes = {
      sm: 'px-2 py-1 text-xs',
      md: 'px-3 py-1 text-sm',
      lg: 'px-4 py-2 text-base',
    };
    return sizes[size];
  };

  const getBadgeClasses = () => {
    return `${getVariantClasses()} ${getSizeClasses()} rounded-full font-medium`;
  };

  return (
    <View className={getBadgeClasses()} style={style}>
      <Text
        className={
          getVariantClasses()
            .split(' ')
            .find((cls) => cls.startsWith('text-')) || ''
        }
        style={textStyle}>
        {children}
      </Text>
    </View>
  );
};
