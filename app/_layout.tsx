import React from 'react';
import { Stack } from 'expo-router';
import '../global.css';

// App router
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
        }}
      />
    </Stack>
  );
}
