import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import type { Booking } from './models';
const KEY = 'silk-road-kitchen:bookings:v1';
type Store = { bookings: Booking[]; ready: boolean; addBooking: (booking: Booking) => void; cancelBooking: (id: string) => void };
const Context = createContext<Store | null>(null);
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const load = async () => {
      try {
        const value = Platform.OS === 'web'
          ? globalThis.localStorage?.getItem(KEY)
          : await FileSystem.readAsStringAsync(`${FileSystem.documentDirectory}${KEY}.json`).catch(() => null);
        if (value) setBookings(JSON.parse(value) as Booking[]);
      } catch { /* Keep an empty list if saved data cannot be read. */ }
      finally { setReady(true); }
    };
    void load();
  }, []);
  useEffect(() => {
    if (!ready) return;
    const value = JSON.stringify(bookings);
    try {
      if (Platform.OS === 'web') globalThis.localStorage?.setItem(KEY, value);
      else void FileSystem.writeAsStringAsync(`${FileSystem.documentDirectory}${KEY}.json`, value).catch(() => {});
    } catch { /* Storage may be unavailable; the current session still works. */ }
  }, [bookings, ready]);
  const value = useMemo<Store>(() => ({ bookings, ready, addBooking: (booking) => setBookings((current) => [booking, ...current]), cancelBooking: (id) => setBookings((current) => current.map((booking) => booking.id === id ? { ...booking, status: 'cancelled' } : booking)) }), [bookings, ready]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useBookings() {
  const store = useContext(Context);
  if (!store) throw new Error('useBookings must be inside BookingProvider');
  return store;
}
