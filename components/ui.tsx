import React from 'react';
import { Image, Pressable, StyleSheet, Text, View, type ImageSourcePropType, type ImageStyle, type ViewStyle } from 'react-native';
import { colors, shadow } from '../constants/theme';

export function PrimaryButton({ title, onPress, disabled = false, compact = false }: { title: string; onPress: () => void; disabled?: boolean; compact?: boolean }) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.primary, compact && styles.compact, disabled && styles.disabled, pressed && !disabled && styles.pressed]}><Text style={styles.primaryText}>{title}</Text></Pressable>;
}
export function OutlineButton({ title, onPress }: { title: string; onPress: () => void }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.outline, pressed && styles.pressed]}><Text style={styles.outlineText}>{title}</Text></Pressable>;
}
export function FoodImage({ source, style, resizeMode = 'cover' }: { source: string | ImageSourcePropType; style?: ImageStyle; resizeMode?: 'cover' | 'contain' }) {
  return <Image source={typeof source === 'string' ? { uri: source } : source} resizeMode={resizeMode} style={[styles.image, style]} />;
}
export function Eyebrow({ children }: { children: React.ReactNode }) { return <Text style={styles.eyebrow}>{children}</Text>; }
export function ScreenTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return <View style={styles.titleWrap}>{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}<Text style={styles.title}>{title}</Text>{subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}</View>;
}
export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) { return <View style={[styles.card, style]}>{children}</View>; }
export function Pill({ children, selected = false, onPress }: { children: React.ReactNode; selected?: boolean; onPress?: () => void }) {
  const content = <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{children}</Text>;
  return onPress ? <Pressable accessibilityRole="button" onPress={onPress} style={[styles.pill, selected && styles.pillSelected]}>{content}</Pressable> : <View style={[styles.pill, selected && styles.pillSelected]}>{content}</View>;
}
export function Quantity({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return <View style={styles.quantity}><Pressable accessibilityRole="button" accessibilityLabel="Decrease quantity" onPress={() => onChange(Math.max(0, value - 1))} style={styles.quantityButton}><Text style={styles.quantitySymbol}>−</Text></Pressable><Text style={styles.quantityValue}>{value}</Text><Pressable accessibilityRole="button" accessibilityLabel="Increase quantity" onPress={() => onChange(value + 1)} style={styles.quantityButton}><Text style={styles.quantitySymbol}>+</Text></Pressable></View>;
}
const styles = StyleSheet.create({
  primary: { minHeight: 58, paddingHorizontal: 24, borderRadius: 18, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center', ...shadow },
  compact: { minHeight: 46, borderRadius: 15, paddingHorizontal: 18 }, disabled: { opacity: 0.45 }, pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  primaryText: { color: colors.white, fontSize: 17, fontWeight: '700', letterSpacing: 0.1 },
  outline: { minHeight: 54, borderRadius: 18, borderWidth: 1, borderColor: colors.green, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 }, outlineText: { color: colors.green, fontSize: 16, fontWeight: '700' },
  image: { backgroundColor: '#E9E4D8' }, eyebrow: { color: colors.gold, fontSize: 12, letterSpacing: 1.8, textTransform: 'uppercase', fontWeight: '800', marginBottom: 8 },
  titleWrap: { marginBottom: 22 }, title: { color: colors.ink, fontSize: 30, lineHeight: 36, letterSpacing: -0.7, fontWeight: '800' }, subtitle: { marginTop: 8, color: colors.muted, fontSize: 15, lineHeight: 22 },
  card: { backgroundColor: colors.white, borderRadius: 22, padding: 16, ...shadow },
  pill: { paddingHorizontal: 17, minHeight: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 22, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line }, pillSelected: { backgroundColor: colors.green, borderColor: colors.green }, pillText: { color: colors.muted, fontWeight: '700', fontSize: 14 }, pillTextSelected: { color: colors.white },
  quantity: { height: 44, padding: 4, borderRadius: 24, backgroundColor: colors.paper, flexDirection: 'row', alignItems: 'center', gap: 10 }, quantityButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }, quantitySymbol: { color: colors.green, fontSize: 20, fontWeight: '600', lineHeight: 23 }, quantityValue: { minWidth: 15, textAlign: 'center', color: colors.ink, fontWeight: '800', fontSize: 15 },
});
