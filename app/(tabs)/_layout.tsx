import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';
import { colors } from '../../constants/theme';
function TabIcon({ symbol, focused }: { symbol: string; focused: boolean }) { return <Text style={{ fontSize: 20, color: focused ? colors.green : colors.muted }}>{symbol}</Text>; }
export default function TabLayout() {
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.green, tabBarInactiveTintColor: colors.muted, tabBarLabelStyle: { fontSize: 12, fontWeight: '700', marginBottom: 4 }, tabBarStyle: { height: 78, paddingTop: 8, borderTopColor: '#ECE9DF', backgroundColor: '#FFFDF8' } }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ focused }) => <TabIcon symbol="⌂" focused={focused} /> }} />
    <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: ({ focused }) => <TabIcon symbol="◉" focused={focused} /> }} />
    <Tabs.Screen name="bookings" options={{ title: 'My bookings', tabBarIcon: ({ focused }) => <TabIcon symbol="▤" focused={focused} /> }} />
  </Tabs>;
}
