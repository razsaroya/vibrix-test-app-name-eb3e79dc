import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Yup from 'yup';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useForm } from '../hooks/useForm';
import { useStore } from '../store';

const loginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const registerSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

interface LoginForm {
  email: string;
  password: string;
}

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const AuthScreen: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { setUser } = useStore();

  const loginForm = useForm<LoginForm>({
    initialValues: { email: '', password: '' },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setUser({
        id: '1',
        name: 'John Doe',
        email: values.email,
      });
    },
  });

  const registerForm = useForm<RegisterForm>({
    initialValues: { name: '', email: '', password: '', confirmPassword: '' },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setUser({
        id: '1',
        name: values.name,
        email: values.email,
      });
    },
  });

  const currentForm = isLogin ? loginForm : registerForm;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <View className="flex-1 justify-center px-6 py-8">
            <View className="mb-8 items-center">
              <Text className="mb-2 text-3xl font-bold text-gray-900">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </Text>
              <Text className="text-center text-gray-600">
                {isLogin
                  ? 'Sign in to your account to continue'
                  : 'Sign up to get started with your account'}
              </Text>
            </View>

            <Card padding="lg" variant="elevated">
              {!isLogin && (
                <Input
                  label="Full Name"
                  placeholder="Enter your full name"
                  leftIcon="person"
                  required
                  {...registerForm.getFieldProps('name')}
                  error={registerForm.touched.name ? registerForm.errors.name : undefined}
                />
              )}

              <Input
                label="Email"
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                leftIcon="mail"
                required
                {...currentForm.getFieldProps('email')}
                error={currentForm.touched.email ? currentForm.errors.email : undefined}
              />

              <Input
                label="Password"
                placeholder="Enter your password"
                secureTextEntry
                leftIcon="lock-closed"
                required
                {...currentForm.getFieldProps('password')}
                error={currentForm.touched.password ? currentForm.errors.password : undefined}
              />

              {!isLogin && (
                <Input
                  label="Confirm Password"
                  placeholder="Confirm your password"
                  secureTextEntry
                  leftIcon="lock-closed"
                  required
                  {...registerForm.getFieldProps('confirmPassword')}
                  error={
                    registerForm.touched.confirmPassword
                      ? registerForm.errors.confirmPassword
                      : undefined
                  }
                />
              )}

              <Button
                title={isLogin ? 'Sign In' : 'Sign Up'}
                onPress={currentForm.handleSubmit}
                loading={currentForm.isSubmitting}
                variant="gradient"
                fullWidth
                style={{ marginTop: 16 }}
              />

              <View className="mt-6 flex-row items-center justify-center">
                <Text className="text-gray-600">
                  {isLogin ? "Don't have an account? " : 'Already have an account? '}
                </Text>
                <Button
                  title={isLogin ? 'Sign Up' : 'Sign In'}
                  onPress={() => {
                    setIsLogin(!isLogin);
                    currentForm.resetForm();
                  }}
                  variant="ghost"
                />
              </View>
            </Card>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
