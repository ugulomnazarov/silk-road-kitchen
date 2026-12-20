import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, FoodImage, Pill, ScreenTitle } from '../../components/ui';
import { colors } from '../../constants/theme';
import { menu, money, type MenuCategory, type MenuItem } from '../../lib/models';

const categories: Array<'All' | MenuCategory> = ['All', 'Plov', 'Salads', 'Soups', 'Drinks'];
function DishCard({ dish }: { dish: MenuItem }) {
  return <Pressable accessibilityRole="button" onPress={() => router.push(`/dish/${dish.id}`)} style={({ pressed }) => [styles.dishCard, pressed && { opacity: 0.88 }]}>
    <FoodImage source={dish.image} style={styles.photo} />
    {dish.badge && <View style={styles.badge}><Text style={styles.badgeText}>{dish.badge}</Text></View>}
    <View style={styles.dishInfo}><View style={styles.nameRow}><Text style={styles.dishName}>{dish.name}</Text><Text style={styles.price}>{money(dish.price)}</Text></View><Text numberOfLines={2} style={styles.description}>{dish.description}</Text><Text style={styles.detail}>PREP {dish.preparationMinutes} MIN <Text style={styles.detailArrow}>  ·  DETAILS ↗</Text></Text></View>
  </Pressable>;
}
export default function MenuScreen() {
  const [category, setCategory] = useState<typeof categories[number]>('All');
  const visible = useMemo(() => category === 'All' ? menu : menu.filter((dish) => dish.category === category), [category]);
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.intro}><ScreenTitle eyebrow="FROM OUR KITCHEN" title="Made with care." subtitle="A few of our favourites, ready to find their way to your table." /></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>{categories.map((item) => <Pill key={item} selected={category === item} onPress={() => setCategory(item)}>{item}</Pill>)}</ScrollView>
    <View style={styles.list}>{visible.map((dish) => <DishCard key={dish.id} dish={dish} />)}</View>
    <Card style={styles.note}><Text style={styles.noteIcon}>✳</Text><View style={styles.noteCopy}><Text style={styles.noteTitle}>Planning a visit?</Text><Text style={styles.noteText}>Reserve your table and choose your dishes ahead of time.</Text></View></Card>
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.paper }, content: { paddingHorizontal: 21, paddingTop: 17, paddingBottom: 32 }, intro: { marginBottom: 0 }, filters: { gap: 8, paddingBottom: 19 }, list: { gap: 15 }, dishCard: { backgroundColor: colors.white, borderRadius: 24, overflow: 'hidden', position: 'relative' }, photo: { width: '100%', height: 180 }, badge: { position: 'absolute', top: 13, left: 13, borderRadius: 20, backgroundColor: '#FFFDF4', paddingHorizontal: 11, paddingVertical: 7 }, badgeText: { color: colors.green, fontSize: 11, fontWeight: '800' }, dishInfo: { padding: 16 }, nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }, dishName: { color: colors.ink, fontSize: 18, fontWeight: '800', flex: 1 }, price: { color: colors.green, fontWeight: '800', fontSize: 13, marginTop: 3 }, description: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 7 }, detail: { color: colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 1.2, marginTop: 12 }, detailArrow: { color: colors.green }, note: { marginTop: 18, padding: 17, flexDirection: 'row', alignItems: 'center', gap: 13 }, noteIcon: { color: colors.gold, fontSize: 25 }, noteCopy: { flex: 1 }, noteTitle: { fontWeight: '800', color: colors.ink, fontSize: 14 }, noteText: { color: colors.muted, fontSize: 12, lineHeight: 17, marginTop: 3 } });
