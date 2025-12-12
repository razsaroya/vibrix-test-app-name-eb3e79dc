import React from 'react';
import { View, Text, TouchableOpacity, Modal as RNModal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
  scrollable?: boolean;
  showCloseButton?: boolean;
  onBackdropPress?: () => void;
}

export const Modal: React.FC<ModalProps> = ({
  visible,
  onClose,
  title,
  children,
  size = 'md',
  scrollable = false,
  showCloseButton = true,
  onBackdropPress,
}) => {
  const getSizeClasses = () => {
    const sizeClasses = {
      sm: 'max-w-sm w-11/12',
      md: 'max-w-md w-11/12',
      lg: 'max-w-lg w-11/12',
      full: 'w-full h-full',
    };
    return sizeClasses[size];
  };

  const handleBackdropPress = () => {
    if (onBackdropPress) {
      onBackdropPress();
    } else {
      onClose();
    }
  };

  const modalContent = (
    <View className="overflow-hidden rounded-lg bg-white">
      {(title || showCloseButton) && (
        <View className="flex-row items-center justify-between border-b border-gray-200 p-4">
          <Text className="flex-1 text-lg font-semibold">{title}</Text>
          {showCloseButton && (
            <TouchableOpacity onPress={onClose} className="ml-4">
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      )}

      {scrollable ? (
        <ScrollView className="max-h-96 p-4">{children}</ScrollView>
      ) : (
        <View className="p-4">{children}</View>
      )}
    </View>
  );

  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity
        className="flex-1 items-center justify-center bg-black bg-opacity-50 p-4"
        activeOpacity={1}
        onPress={handleBackdropPress}>
        <TouchableOpacity
          className={getSizeClasses()}
          activeOpacity={1}
          onPress={() => {}} // Prevent closing when touching modal content
        >
          {modalContent}
        </TouchableOpacity>
      </TouchableOpacity>
    </RNModal>
  );
};
