import React from 'react';
import { TouchableOpacity, Text, ViewStyle, TextStyle } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
  textStyle,
}) => {
  return (
    <TouchableOpacity
      className={`py-3 px-6 rounded-lg items-center justify-center ${
        variant === 'primary' ? 'bg-blue-500' : 'bg-gray-100 border border-gray-300'
      } ${disabled ? 'opacity-50' : ''} w-full`}
      style={style}
      onPress={onPress}
      disabled={disabled}
    >
      <Text 
        className={`text-base font-semibold ${
          variant === 'primary' ? 'text-white' : 'text-gray-800'
        }`}
        style={textStyle}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};
