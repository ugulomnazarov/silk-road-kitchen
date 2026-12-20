import type { Booking } from './models';
const tables = [{ number: 1, seats: 2 }, { number: 2, seats: 2 }, { number: 3, seats: 4 }, { number: 4, seats: 4 }, { number: 5, seats: 6 }, { number: 6, seats: 8 }];
export function findFreeTable(date: string, time: string, guests: number, bookings: Booking[]) {
  return tables.find((table) => table.seats >= guests && !bookings.some((booking) => booking.date === date && booking.time === time && booking.tableNumber === table.number && booking.status !== 'cancelled'));
}
export function suggestTimes(date: string, time: string, guests: number, bookings: Booking[]) {
  return ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30'].filter((candidate) => candidate !== time && findFreeTable(date, candidate, guests, bookings)).slice(0, 3);
}
