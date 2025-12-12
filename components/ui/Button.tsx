import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  style,
  textStyle,
}) => {
  const getButtonClasses = () => {
    const baseClasses = 'rounded-lg flex-row items-center justify-center';
    const sizeClasses = {
      sm: 'px-3 py-2',
      md: 'px-4 py-3',
      lg: 'px-6 py-4',
    };
    const variantClasses = {
      primary: 'bg-blue-600',
      secondary: 'bg-gray-600',
      outline: 'border-2 border-blue-600 bg-transparent',
      ghost: 'bg-transparent',
      gradient: '', // Handled separately
    };

    let classes = `${baseClasses} ${sizeClasses[size]}`;

    if (variant !== 'gradient') {
      classes += ` ${variantClasses[variant]}`;
    }

    if (disabled || loading) {
      classes += ' opacity-50';
    }

    if (fullWidth) {
      classes += ' w-full';
    }

    return classes;
  };

  const getTextClasses = () => {
    const baseClasses = 'font-semibold text-center';
    const sizeClasses = {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    };
    const variantClasses = {
      primary: 'text-white',
      secondary: 'text-white',
      outline: 'text-blue-600',
      ghost: 'text-blue-600',
      gradient: 'text-white',
    };

    return `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`;
  };

  const buttonContent = (
    <>
      {loading && <ActivityIndicator size="small" color="white" style={{ marginRight: 8 }} />}
      {!loading && leftIcon && <View style={{ marginRight: 8 }}>{leftIcon}</View>}
      <Text className={getTextClasses()} style={textStyle}>
        {title}
      </Text>
      {!loading && rightIcon && <View style={{ marginLeft: 8 }}>{rightIcon}</View>}
    </>
  );

  if (variant === 'gradient') {
    return (
      <TouchableOpacity
        className={getButtonClasses().replace(
          'bg-blue-600',
          'bg-gradient-to-r from-blue-600 to-blue-800'
        )}
        onPress={onPress}
        disabled={disabled || loading}
        style={[fullWidth && { width: '100%' }, style]}>
        {buttonContent}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      className={getButtonClasses()}
      onPress={onPress}
      disabled={disabled || loading}
      style={style}>
      {buttonContent}
    </TouchableOpacity>
  );
};
