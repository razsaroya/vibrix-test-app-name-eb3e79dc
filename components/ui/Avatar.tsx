import React from 'react';
import { View, Text, TouchableOpacity, Image, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'circle' | 'square' | 'rounded';
  showBadge?: boolean;
  badgeColor?: string;
  badgePosition?: 'top-right' | 'bottom-right';
  onPress?: () => void;
  style?: ViewStyle;
}

export const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = 'md',
  variant = 'circle',
  showBadge = false,
  badgeColor = '#10B981',
  badgePosition = 'bottom-right',
  onPress,
  style,
}) => {
  const getSizeClasses = () => {
    const sizes = {
      sm: { width: 32, height: 32, fontSize: 14 },
      md: { width: 48, height: 48, fontSize: 18 },
      lg: { width: 64, height: 64, fontSize: 24 },
      xl: { width: 80, height: 80, fontSize: 28 },
    };
    return sizes[size];
  };

  const getVariantClasses = () => {
    const variants = {
      circle: 'rounded-full',
      square: '',
      rounded: 'rounded-lg',
    };
    return variants[variant];
  };

  const getBadgePosition = () => {
    const { width } = getSizeClasses();
    const badgeSize = Math.round(width * 0.25);

    const positions = {
      'top-right': {
        position: 'absolute' as const,
        top: 0,
        right: 0,
        width: badgeSize,
        height: badgeSize,
      },
      'bottom-right': {
        position: 'absolute' as const,
        bottom: 0,
        right: 0,
        width: badgeSize,
        height: badgeSize,
      },
    };

    return positions[badgePosition];
  };

  const getInitials = (fullName: string): string => {
    return fullName
      .split(' ')
      .map((word) => word.charAt(0))
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  const generateBackgroundColor = (str: string): string => {
    const colors = [
      '#EF4444',
      '#F97316',
      '#F59E0B',
      '#EAB308',
      '#84CC16',
      '#22C55E',
      '#10B981',
      '#14B8A6',
      '#06B6D4',
      '#0EA5E9',
      '#3B82F6',
      '#6366F1',
      '#8B5CF6',
      '#A855F7',
      '#D946EF',
      '#EC4899',
    ];

    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors[Math.abs(hash) % colors.length];
  };

  const sizeStyle = getSizeClasses();
  const containerStyle = {
    width: sizeStyle.width,
    height: sizeStyle.height,
    position: 'relative' as const,
    ...style,
  };

  const avatarContent = () => {
    if (source) {
      return (
        <Image
          source={{ uri: source }}
          className={`${getVariantClasses()} bg-gray-200`}
          style={[sizeStyle, { resizeMode: 'cover' }]}
        />
      );
    }

    if (name) {
      const initials = getInitials(name);
      const backgroundColor = generateBackgroundColor(name);

      return (
        <View
          className={`${getVariantClasses()} items-center justify-center`}
          style={[sizeStyle, { backgroundColor }]}>
          <Text className="font-semibold text-white" style={{ fontSize: sizeStyle.fontSize }}>
            {initials}
          </Text>
        </View>
      );
    }

    // Default icon
    return (
      <View
        className={`${getVariantClasses()} items-center justify-center bg-gray-300`}
        style={sizeStyle}>
        <Ionicons name="person" size={sizeStyle.fontSize} color="#6B7280" />
      </View>
    );
  };

  const Component = onPress ? TouchableOpacity : View;

  return (
    <Component style={containerStyle} onPress={onPress} activeOpacity={onPress ? 0.7 : 1}>
      {avatarContent()}

      {showBadge && (
        <View
          className="rounded-full border-2 border-white"
          style={[getBadgePosition(), { backgroundColor: badgeColor }]}
        />
      )}
    </Component>
  );
};
