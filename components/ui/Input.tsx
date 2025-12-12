import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: 'default' | 'outlined' | 'underlined';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: any;
  inputStyle?: any;
  required?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  variant = 'default',
  size = 'md',
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  inputStyle,
  required = false,
  secureTextEntry,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const getContainerClasses = () => {
    const baseClasses = 'mb-4';
    return baseClasses;
  };

  const getInputContainerClasses = () => {
    const baseClasses = 'flex-row items-center';
    const sizeClasses = {
      sm: 'px-3 py-2',
      md: 'px-4 py-3',
      lg: 'px-5 py-4',
    };
    const variantClasses = {
      default: 'bg-gray-100 rounded-lg',
      outlined: 'border-2 border-gray-300 rounded-lg bg-white',
      underlined: 'border-b-2 border-gray-300 bg-transparent',
    };

    let classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`;

    if (isFocused) {
      if (variant === 'outlined' || variant === 'underlined') {
        classes += ' border-blue-500';
      } else {
        classes += ' bg-gray-200';
      }
    }

    if (error) {
      if (variant === 'outlined' || variant === 'underlined') {
        classes += ' border-red-500';
      } else {
        classes += ' bg-red-50';
      }
    }

    return classes;
  };

  const getInputClasses = () => {
    const baseClasses = 'flex-1';
    const sizeClasses = {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    };

    return `${baseClasses} ${sizeClasses[size]}`;
  };

  const getLabelClasses = () => {
    const baseClasses = 'mb-2 font-medium';
    const sizeClasses = {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    };

    let classes = `${baseClasses} ${sizeClasses[size]}`;

    if (error) {
      classes += ' text-red-600';
    } else {
      classes += ' text-gray-700';
    }

    return classes;
  };

  const getHelperTextClasses = () => {
    const baseClasses = 'mt-1 text-sm';

    if (error) {
      return `${baseClasses} text-red-600`;
    } else {
      return `${baseClasses} text-gray-500`;
    }
  };

  const handlePasswordToggle = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const showPasswordIcon = secureTextEntry && !rightIcon;
  const actualSecureTextEntry = secureTextEntry && !isPasswordVisible;

  return (
    <View className={getContainerClasses()} style={containerStyle}>
      {label && (
        <Text className={getLabelClasses()}>
          {label}
          {required && <Text className="ml-1 text-red-500">*</Text>}
        </Text>
      )}

      <View className={getInputContainerClasses()}>
        {leftIcon && <Ionicons name={leftIcon} size={20} color="#666" style={{ marginRight: 8 }} />}

        <TextInput
          className={getInputClasses()}
          style={inputStyle}
          secureTextEntry={actualSecureTextEntry}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor="#999"
          {...props}
        />

        {showPasswordIcon && (
          <TouchableOpacity onPress={handlePasswordToggle} style={{ marginLeft: 8 }}>
            <Ionicons name={isPasswordVisible ? 'eye-off' : 'eye'} size={20} color="#666" />
          </TouchableOpacity>
        )}

        {rightIcon && !showPasswordIcon && (
          <TouchableOpacity onPress={onRightIconPress} style={{ marginLeft: 8 }}>
            <Ionicons name={rightIcon} size={20} color="#666" />
          </TouchableOpacity>
        )}
      </View>

      {(error || helperText) && (
        <Text className={getHelperTextClasses()}>{error || helperText}</Text>
      )}
    </View>
  );
};
