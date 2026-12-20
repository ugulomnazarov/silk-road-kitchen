export type MenuCategory = 'Plov' | 'Salads' | 'Soups' | 'Drinks';
export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';
export type MenuItem = { id: string; name: string; category: MenuCategory; price: number; preparationMinutes: number; description: string; image: string; badge?: string };
export type OrderItem = { menuItemId: string; quantity: number };
export type Booking = { id: string; confirmationNumber: string; customerName: string; phone: string; date: string; time: string; guests: number; tableNumber: number; status: BookingStatus; orderItems: OrderItem[]; createdAt: string };

export const menu: MenuItem[] = [
  { id: 'plov', name: 'Samarkand plov', category: 'Plov', price: 68000, preparationMinutes: 60, description: 'Slow-cooked rice with tender beef, golden carrots, chickpeas and fragrant cumin.', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&auto=format&fit=crop&q=85', badge: 'Guest favourite' },
  { id: 'wedding-plov', name: 'Wedding plov', category: 'Plov', price: 76000, preparationMinutes: 75, description: 'Our celebratory plov with raisins, quail eggs and hand-cut beef.', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&auto=format&fit=crop&q=85' },
  { id: 'achichuk', name: 'Achichuk salad', category: 'Salads', price: 24000, preparationMinutes: 10, description: 'Ripe tomatoes, sweet onion and fresh basil, sliced to order.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=85', badge: 'Fresh today' },
  { id: 'green-salad', name: 'Garden greens', category: 'Salads', price: 28000, preparationMinutes: 12, description: 'Crisp cucumber, herbs, radish and a light lemon dressing.', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900&auto=format&fit=crop&q=85' },
  { id: 'lagman', name: 'Hand-pulled lagman', category: 'Soups', price: 52000, preparationMinutes: 25, description: 'Silky handmade noodles in a rich beef and vegetable broth.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&auto=format&fit=crop&q=85' },
  { id: 'manti', name: 'Steamed manti', category: 'Soups', price: 48000, preparationMinutes: 35, description: 'Five delicate dumplings filled with beef, onion and black pepper.', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=900&auto=format&fit=crop&q=85' },
  { id: 'tea', name: 'Green tea pot', category: 'Drinks', price: 18000, preparationMinutes: 5, description: 'A full pot of fragrant Uzbek green tea, served traditionally.', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=900&auto=format&fit=crop&q=85' },
  { id: 'compote', name: 'Apricot compote', category: 'Drinks', price: 16000, preparationMinutes: 3, description: 'Chilled homemade compote with sun-ripened apricots.', image: 'https://images.unsplash.com/photo-1513558161293-cdadcf0818ed?w=900&auto=format&fit=crop&q=85' },
];
export const money = (amount: number) => `${new Intl.NumberFormat('en-US').format(amount)} UZS`;
export const itemFor = (id: string) => menu.find((item) => item.id === id)!;
export const orderTotal = (items: OrderItem[]) => items.reduce((sum, line) => sum + itemFor(line.menuItemId).price * line.quantity, 0);
