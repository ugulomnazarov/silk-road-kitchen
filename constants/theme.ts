import { Platform } from 'react-native';
export const colors = { ink: '#20251F', muted: '#7D8177', paper: '#F7F6F0', white: '#FFFFFF', green: '#244A38', greenSoft: '#E8EFE8', gold: '#C78D42', line: '#E7E5DC', red: '#A3483D' };
export const shadow = Platform.select({ ios: { shadowColor: '#15251A', shadowOpacity: 0.08, shadowRadius: 14, shadowOffset: { width: 0, height: 5 } }, android: { elevation: 2 }, default: {} });
