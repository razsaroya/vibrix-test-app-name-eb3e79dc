import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Avatar, Button, Card, Input, Modal } from '../components/ui';
import { useForm } from '../hooks/useForm';
import { useStore } from '../store';
import { profileSchema } from '../utils/validation';
import { HapticUtils } from '../utils/helpers';

interface ProfileForm {
  name: string;
  email: string;
  phone?: string;
  bio?: string;
}

export const ProfileScreen: React.FC = () => {
  const { user, setUser } = useStore();
  const [showEditModal, setShowEditModal] = useState(false);
  const [avatarUri, setAvatarUri] = useState(user?.avatar);

  const profileForm = useForm<ProfileForm>({
    initialValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      bio: user?.bio || '',
    },
    validationSchema: profileSchema,
    onSubmit: async (values) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setUser({
        ...user!,
        ...values,
        avatar: avatarUri,
      });

      setShowEditModal(false);
      HapticUtils.success();
    },
  });

  const handleImagePicker = async () => {
    Alert.alert('Select Image', 'Choose how you want to select an image', [
      { text: 'Camera', onPress: () => pickImage('camera') },
      { text: 'Gallery', onPress: () => pickImage('gallery') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const pickImage = async (source: 'camera' | 'gallery') => {
    try {
      const result =
        source === 'camera'
          ? await ImagePicker.launchCameraAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.8,
            })
          : await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.8,
            });

      if (!result.canceled && result.assets[0]) {
        setAvatarUri(result.assets[0].uri);
        HapticUtils.light();
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const profileOptions = [
    {
      title: 'Account Settings',
      icon: 'settings-outline' as const,
      onPress: () => console.log('Account Settings'),
    },
    {
      title: 'Privacy & Security',
      icon: 'shield-outline' as const,
      onPress: () => console.log('Privacy'),
    },
    {
      title: 'Notifications',
      icon: 'notifications-outline' as const,
      onPress: () => console.log('Notifications'),
    },
    {
      title: 'Help & Support',
      icon: 'help-circle-outline' as const,
      onPress: () => console.log('Help'),
    },
    {
      title: 'About',
      icon: 'information-circle-outline' as const,
      onPress: () => console.log('About'),
    },
  ];

  if (!user) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-xl text-gray-600">Please sign in to view profile</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between bg-white px-4 py-3">
          <Text className="text-xl font-bold text-gray-900">Profile</Text>
          <TouchableOpacity onPress={() => setShowEditModal(true)}>
            <Ionicons name="pencil" size={24} color="#3B82F6" />
          </TouchableOpacity>
        </View>

        {/* Profile Info Card */}
        <Card margin="md" padding="lg" variant="elevated">
          <View className="items-center">
            <TouchableOpacity onPress={handleImagePicker}>
              <Avatar
                source={avatarUri}
                name={user.name}
                size="xl"
                showBadge
                style={{ marginBottom: 16 }}
              />
            </TouchableOpacity>

            <Text className="mb-2 text-2xl font-bold text-gray-900">{user.name}</Text>
            <Text className="mb-4 text-gray-600">{user.email}</Text>

            {user.bio && <Text className="text-center leading-6 text-gray-700">{user.bio}</Text>}
          </View>
        </Card>

        {/* Quick Stats */}
        <Card margin="md" padding="lg" variant="outlined">
          <View className="flex-row justify-around">
            <View className="items-center">
              <Text className="text-2xl font-bold text-blue-600">0</Text>
              <Text className="text-sm text-gray-600">Posts</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl font-bold text-green-600">0</Text>
              <Text className="text-sm text-gray-600">Followers</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl font-bold text-purple-600">0</Text>
              <Text className="text-sm text-gray-600">Following</Text>
            </View>
          </View>
        </Card>

        {/* Options */}
        <Card margin="md" padding="none" variant="outlined">
          {profileOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              className={`flex-row items-center justify-between px-6 py-4 ${
                index < profileOptions.length - 1 ? 'border-b border-gray-100' : ''
              }`}
              onPress={option.onPress}>
              <View className="flex-row items-center">
                <Ionicons
                  name={option.icon}
                  size={24}
                  color="#6B7280"
                  style={{ marginRight: 16 }}
                />
                <Text className="font-medium text-gray-900">{option.title}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#6B7280" />
            </TouchableOpacity>
          ))}
        </Card>

        <View className="px-4 py-6">
          <Button
            title="Sign Out"
            onPress={() => {
              Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Sign Out',
                  style: 'destructive',
                  onPress: () => {
                    useStore.getState().logout();
                    HapticUtils.light();
                  },
                },
              ]);
            }}
            variant="outline"
            style={{ borderColor: '#EF4444' }}
            textStyle={{ color: '#EF4444' }}
          />
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Profile"
        size="lg"
        scrollable>
        <View className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            required
            {...profileForm.getFieldProps('name')}
            error={profileForm.touched.name ? profileForm.errors.name : undefined}
          />

          <Input
            label="Email"
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            required
            {...profileForm.getFieldProps('email')}
            error={profileForm.touched.email ? profileForm.errors.email : undefined}
          />

          <Input
            label="Phone"
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
            {...profileForm.getFieldProps('phone')}
            error={profileForm.touched.phone ? profileForm.errors.phone : undefined}
          />

          <Input
            label="Bio"
            placeholder="Tell us about yourself"
            multiline
            numberOfLines={4}
            {...profileForm.getFieldProps('bio')}
            error={profileForm.touched.bio ? profileForm.errors.bio : undefined}
          />

          <View className="mt-6 flex-row space-x-3">
            <Button
              title="Cancel"
              onPress={() => setShowEditModal(false)}
              variant="outline"
              style={{ flex: 1 }}
            />
            <Button
              title="Save Changes"
              onPress={profileForm.handleSubmit}
              loading={profileForm.isSubmitting}
              variant="gradient"
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
