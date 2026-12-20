import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FoodImage, PrimaryButton } from '../../components/ui';
import { colors } from '../../constants/theme';
import { menu, money } from '../../lib/models';
export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dish = menu.find((item) => item.id === id) ?? menu[0];
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={styles.content}>
    <Pressable accessibilityRole="button" onPress={() => { if (router.canGoBack()) router.back(); else router.replace('/menu'); }} style={styles.back}><Text style={styles.backText}>←  BACK TO MENU</Text></Pressable>
    <FoodImage source={dish.image} style={styles.photo} />
    <Text style={styles.eyebrow}>{dish.category.toUpperCase()}  ·  {dish.preparationMinutes} MIN</Text>
    <Text style={styles.name}>{dish.name}</Text>
    <Text style={styles.price}>{money(dish.price)}</Text>
    <Text style={styles.description}>{dish.description}</Text>
    <View style={styles.rule} /><Text style={styles.label}>FROM OUR KITCHEN</Text><Text style={styles.body}>Made fresh with ingredients we know and love. Add this dish to a pre-order and let our kitchen get started before you arrive.</Text>
    <View style={styles.cta}><PrimaryButton title="Book & pre-order" onPress={() => router.push('/book')} /></View>
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.paper }, content: { padding: 20, paddingBottom: 38 }, back: { height: 40, justifyContent: 'center', marginBottom: 10 }, backText: { color: colors.green, fontSize: 11, fontWeight: '900', letterSpacing: 1.2 }, photo: { width: '100%', height: 280, borderRadius: 25, marginBottom: 22 }, eyebrow: { color: colors.gold, fontSize: 11, letterSpacing: 1.4, fontWeight: '900' }, name: { color: colors.ink, fontSize: 32, letterSpacing: -0.8, fontWeight: '800', marginTop: 10 }, price: { color: colors.green, fontSize: 19, fontWeight: '800', marginTop: 5 }, description: { color: colors.muted, fontSize: 16, lineHeight: 24, marginTop: 14 }, rule: { height: 1, backgroundColor: colors.line, marginVertical: 23 }, label: { color: colors.gold, fontSize: 10, letterSpacing: 1.4, fontWeight: '900' }, body: { color: colors.ink, fontSize: 14, lineHeight: 21, marginTop: 8 }, cta: { marginTop: 28 } });
