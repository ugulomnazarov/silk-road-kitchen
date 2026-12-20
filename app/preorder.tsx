import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FoodImage, PrimaryButton, Quantity, ScreenTitle } from '../components/ui';
import { colors } from '../constants/theme';
import { useBookings } from '../lib/booking-store';
import { menu, money, orderTotal, type OrderItem } from '../lib/models';
export default function PreOrderScreen() {
  const params = useLocalSearchParams<{ date: string; time: string; guests: string; table: string; name: string; phone: string }>();
  const { addBooking } = useBookings();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const lines = useMemo<OrderItem[]>(() => Object.entries(quantities).filter(([, quantity]) => quantity > 0).map(([menuItemId, quantity]) => ({ menuItemId, quantity })), [quantities]);
  const total = orderTotal(lines);
  const selected = menu.filter((item) => item.category !== 'Drinks' || quantities[item.id]);
  const latestPrep = Math.max(0, ...lines.map((line) => menu.find((item) => item.id === line.menuItemId)!.preparationMinutes));
  const confirm = () => {
    const bookingAt = new Date(`${params.date}T${params.time}:00`);
    if (bookingAt.getTime() < Date.now() + 2 * 60 * 60 * 1000) { Alert.alert('Please choose a later time', 'The kitchen needs at least 2 hours to prepare your pre-order. Go back and select a later day or time.'); return; }
    const id = `${Date.now()}`;
    const confirmationNumber = `${Math.floor(100000 + Math.random() * 900000)}`;
    addBooking({ id, confirmationNumber, customerName: params.name, phone: params.phone, date: params.date, time: params.time, guests: Number(params.guests), tableNumber: Number(params.table), status: 'confirmed', orderItems: lines, createdAt: new Date().toISOString() });
    router.replace({ pathname: '/confirmed', params: { id } });
  };
  const kitchenStart = new Date(`${params.date}T${params.time}:00`);
  kitchenStart.setMinutes(kitchenStart.getMinutes() - latestPrep);
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <Pressable accessibilityRole="button" onPress={() => { if (router.canGoBack()) router.back(); else router.replace('/book'); }} style={styles.back}><Text style={styles.backText}>←  BACK TO YOUR TABLE</Text></Pressable>
    <ScreenTitle eyebrow="STEP 2 OF 2" title="What sounds good?" subtitle="Choose a few dishes so our kitchen can get a head start." />
    <View style={styles.bookingSummary}><Text style={styles.summaryIcon}>✳</Text><Text style={styles.summaryText}>{new Date(`${params.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} · {params.time} · {params.guests} guests</Text></View>
    <Text style={styles.groupLabel}>A LITTLE SOMETHING TO SHARE</Text>
    <View style={styles.dishes}>{selected.map((dish) => <View key={dish.id} style={styles.dish}><FoodImage source={dish.image} style={styles.photo} /><View style={styles.copy}><Text style={styles.dishName}>{dish.name}</Text><Text style={styles.price}>{money(dish.price)}</Text><Text style={styles.prep}>PREP {dish.preparationMinutes} MIN</Text></View><Quantity value={quantities[dish.id] ?? 0} onChange={(value) => setQuantities((current) => ({ ...current, [dish.id]: value }))} /></View>)}</View>
    <Text style={styles.groupLabel}>SOMETHING TO SIP</Text><View style={styles.dishes}>{menu.filter((dish) => dish.category === 'Drinks').map((dish) => <View key={dish.id} style={styles.drink}><View style={styles.drinkCopy}><Text style={styles.dishName}>{dish.name}</Text><Text style={styles.price}>{money(dish.price)}</Text></View><Quantity value={quantities[dish.id] ?? 0} onChange={(value) => setQuantities((current) => ({ ...current, [dish.id]: value }))} /></View>)}</View>
    <View style={styles.prepNote}><Text style={styles.prepNoteTitle}>A little planning goes a long way.</Text><Text style={styles.prepNoteText}>Please place your pre-order at least 2 hours before you arrive. {lines.length ? `With your current selection, our kitchen plans to start around ${kitchenStart.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}.` : 'Our kitchen will plan its start around your chosen dishes.'}</Text></View>
    {lines.length > 0 && <View style={styles.totalRow}><View><Text style={styles.totalLabel}>YOUR PRE-ORDER</Text><Text style={styles.totalPrice}>{money(total)}</Text></View><Text style={styles.lineCount}>{lines.reduce((sum, line) => sum + line.quantity, 0)} items</Text></View>}
    <View style={styles.cta}><PrimaryButton title={lines.length ? `Confirm table & dishes · ${money(total)}` : 'Confirm table without dishes'} onPress={confirm} /></View>
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.paper }, content: { paddingHorizontal: 20, paddingTop: 3, paddingBottom: 30 }, back: { height: 38, justifyContent: 'center', marginBottom: 9 }, backText: { color: colors.green, fontSize: 10, fontWeight: '900', letterSpacing: 1 }, bookingSummary: { flexDirection: 'row', alignItems: 'center', padding: 13, gap: 9, backgroundColor: colors.greenSoft, borderRadius: 14, marginBottom: 22 }, summaryIcon: { color: colors.gold, fontSize: 17 }, summaryText: { color: colors.green, fontSize: 13, fontWeight: '800' }, groupLabel: { fontSize: 10, color: colors.gold, letterSpacing: 1.4, fontWeight: '900', marginBottom: 10, marginTop: 4 }, dishes: { gap: 9, marginBottom: 20 }, dish: { backgroundColor: colors.white, borderRadius: 20, padding: 10, flexDirection: 'row', alignItems: 'center', gap: 10 }, photo: { width: 64, height: 68, borderRadius: 13 }, copy: { flex: 1 }, dishName: { color: colors.ink, fontWeight: '800', fontSize: 13 }, price: { color: colors.green, fontWeight: '800', fontSize: 12, marginTop: 3 }, prep: { color: colors.gold, fontSize: 8, fontWeight: '900', letterSpacing: 0.9, marginTop: 5 }, drink: { backgroundColor: colors.white, borderRadius: 17, padding: 12, paddingLeft: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, drinkCopy: { flex: 1 }, prepNote: { backgroundColor: '#F1EEE3', borderRadius: 17, padding: 15 }, prepNoteTitle: { color: colors.ink, fontWeight: '800', fontSize: 13 }, prepNoteText: { color: colors.muted, lineHeight: 18, fontSize: 12, marginTop: 5 }, totalRow: { marginTop: 20, paddingTop: 15, borderTopWidth: 1, borderTopColor: colors.line, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }, totalLabel: { color: colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 1 }, totalPrice: { color: colors.ink, fontWeight: '900', fontSize: 20, marginTop: 4 }, lineCount: { color: colors.muted, fontSize: 12 }, cta: { marginTop: 18 } });
