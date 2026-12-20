import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { BookingProvider } from '../lib/booking-store';
import { colors } from '../constants/theme';

export default function RootLayout() {
  return <BookingProvider><StatusBar style="dark" /><Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.paper } }}><Stack.Screen name="(tabs)" /><Stack.Screen name="book" options={{ presentation: 'card' }} /><Stack.Screen name="preorder" options={{ presentation: 'card' }} /><Stack.Screen name="confirmed" options={{ presentation: 'modal' }} /><Stack.Screen name="dish/[id]" options={{ presentation: 'modal' }} /></Stack></BookingProvider>;
}
