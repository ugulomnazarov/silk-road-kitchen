import { router } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, OutlineButton, PrimaryButton, ScreenTitle } from '../../components/ui';
import { colors } from '../../constants/theme';
import { useBookings } from '../../lib/booking-store';
import { itemFor, money, orderTotal } from '../../lib/models';
export default function BookingsScreen() {
  const { bookings, cancelBooking } = useBookings();
  const cancel = (id: string) => Alert.alert('Cancel this booking?', 'Your table reservation will be released.', [{ text: 'Keep booking', style: 'cancel' }, { text: 'Cancel booking', style: 'destructive', onPress: () => cancelBooking(id) }]);
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <ScreenTitle eyebrow="YOUR PLANS" title="My bookings" subtitle="Your table, your time, all in one place." />
    {bookings.length === 0 ? <Card style={styles.empty}><View style={styles.emptyIcon}><Text style={styles.emptyGlyph}>⌂</Text></View><Text style={styles.emptyTitle}>Your next good evening starts here.</Text><Text style={styles.emptyText}>Book a table, then choose what you would like waiting when you arrive.</Text><View style={styles.emptyButton}><PrimaryButton title="Book a table" onPress={() => router.push('/book')} /></View></Card> : <View style={styles.stack}>{bookings.map((booking) => <Card key={booking.id} style={styles.booking}>
      <View style={styles.bookingTop}><Text style={styles.confirmation}>#{booking.confirmationNumber}</Text><View style={[styles.status, booking.status === 'cancelled' && styles.statusCancelled]}><Text style={[styles.statusText, booking.status === 'cancelled' && styles.statusTextCancelled]}>{booking.status.toUpperCase()}</Text></View></View>
      <Text style={styles.when}>{new Date(`${booking.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text><Text style={styles.meta}>{booking.time}  ·  {booking.guests} guests  ·  Table {booking.tableNumber}</Text>
      <View style={styles.divider} /><Text style={styles.orderLabel}>PRE-ORDER</Text>{booking.orderItems.length === 0 ? <Text style={styles.orderText}>No dishes selected</Text> : booking.orderItems.map((line) => <Text key={line.menuItemId} style={styles.orderText}>{line.quantity} × {itemFor(line.menuItemId).name}</Text>)}
      {booking.orderItems.length > 0 && <Text style={styles.total}>{money(orderTotal(booking.orderItems))}</Text>}
      {booking.status !== 'cancelled' && <View style={styles.cancel}><OutlineButton title="Cancel booking" onPress={() => cancel(booking.id)} /></View>}
    </Card>)}</View>}
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.paper }, content: { paddingHorizontal: 22, paddingTop: 20, paddingBottom: 35 }, empty: { alignItems: 'center', padding: 23, marginTop: 8 }, emptyIcon: { width: 64, height: 64, backgroundColor: colors.greenSoft, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 16 }, emptyGlyph: { fontSize: 33, color: colors.green }, emptyTitle: { color: colors.ink, fontWeight: '800', fontSize: 18, textAlign: 'center' }, emptyText: { color: colors.muted, textAlign: 'center', lineHeight: 21, marginTop: 8, fontSize: 14 }, emptyButton: { width: '100%', marginTop: 19 }, stack: { gap: 13 }, booking: { padding: 17 }, bookingTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, confirmation: { color: colors.gold, fontSize: 12, fontWeight: '900', letterSpacing: 1 }, status: { backgroundColor: colors.greenSoft, borderRadius: 12, paddingHorizontal: 9, paddingVertical: 5 }, statusCancelled: { backgroundColor: '#F7E8E5' }, statusText: { color: colors.green, fontWeight: '900', fontSize: 9, letterSpacing: 0.7 }, statusTextCancelled: { color: colors.red }, when: { color: colors.ink, fontSize: 20, fontWeight: '800', marginTop: 13 }, meta: { color: colors.muted, fontSize: 13, marginTop: 4 }, divider: { height: 1, backgroundColor: colors.line, marginVertical: 16 }, orderLabel: { color: colors.gold, fontSize: 10, letterSpacing: 1.3, fontWeight: '900', marginBottom: 6 }, orderText: { color: colors.ink, fontSize: 14, marginTop: 4 }, total: { color: colors.green, fontSize: 15, fontWeight: '900', marginTop: 10 }, cancel: { marginTop: 16 } });
