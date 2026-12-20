import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, PrimaryButton } from '../components/ui';
import { colors } from '../constants/theme';
import { useBookings } from '../lib/booking-store';
import { itemFor, money, orderTotal } from '../lib/models';
export default function ConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings } = useBookings();
  const booking = bookings.find((item) => item.id === id);
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={styles.content}>
    <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={styles.close}><Text style={styles.closeText}>CLOSE</Text></Pressable>
    <View style={styles.mark}><Text style={styles.check}>✓</Text></View><Text style={styles.kicker}>IT'S A DATE</Text><Text style={styles.title}>Your table is{ '\n' }waiting for you.</Text><Text style={styles.subtitle}>We've saved you a seat at Silk Road Kitchen. We can't wait to see you.</Text>
    {booking && <Card style={styles.details}><Text style={styles.label}>YOUR CONFIRMATION</Text><Text style={styles.code}>#{booking.confirmationNumber}</Text><View style={styles.line} /><Text style={styles.date}>{new Date(`${booking.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text><Text style={styles.meta}>{booking.time} · {booking.guests} guests · Table {booking.tableNumber}</Text><View style={styles.line} /><Text style={styles.label}>HEADING TO THE KITCHEN</Text>{booking.orderItems.length ? <>{booking.orderItems.map((line) => <Text key={line.menuItemId} style={styles.order}>{line.quantity} × {itemFor(line.menuItemId).name}</Text>)}<Text style={styles.total}>{money(orderTotal(booking.orderItems))}</Text></> : <Text style={styles.meta}>No dishes pre-ordered</Text>}</Card>}
    <View style={styles.bottom}><PrimaryButton title="View my bookings" onPress={() => router.replace('/bookings')} /><Text style={styles.fine}>A confirmation number is saved in My bookings on this device.</Text></View>
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.paper }, content: { flexGrow: 1, padding: 23, paddingTop: 7, paddingBottom: 30 }, close: { height: 37, alignItems: 'flex-end', justifyContent: 'center' }, closeText: { color: colors.muted, fontSize: 10, fontWeight: '900', letterSpacing: 1.5 }, mark: { width: 68, height: 68, borderRadius: 23, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center', marginTop: 16 }, check: { color: colors.white, fontSize: 34, fontWeight: '500' }, kicker: { color: colors.gold, fontSize: 10, letterSpacing: 2, fontWeight: '900', marginTop: 24 }, title: { color: colors.ink, fontSize: 37, lineHeight: 42, letterSpacing: -1.2, fontWeight: '800', marginTop: 8 }, subtitle: { color: colors.muted, fontSize: 15, lineHeight: 22, marginTop: 10, maxWidth: 320 }, details: { marginTop: 22, padding: 18 }, label: { color: colors.gold, fontWeight: '900', fontSize: 9, letterSpacing: 1.4 }, code: { color: colors.green, fontWeight: '900', fontSize: 21, letterSpacing: 1, marginTop: 5 }, line: { height: 1, backgroundColor: colors.line, marginVertical: 14 }, date: { color: colors.ink, fontWeight: '800', fontSize: 17 }, meta: { color: colors.muted, fontSize: 13, marginTop: 4 }, order: { color: colors.ink, fontSize: 14, marginTop: 7 }, total: { color: colors.green, fontWeight: '900', fontSize: 15, marginTop: 9 }, bottom: { marginTop: 'auto', paddingTop: 23 }, fine: { textAlign: 'center', color: colors.muted, fontSize: 11, lineHeight: 16, marginTop: 10 } });
