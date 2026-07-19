import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Food } from '@/types/models';
import { ddayText, expirationLevel } from '@/utils/date';
import { FoodLineIcon } from './food-line-icon';

const status = { free: ['여유', '#dcefe1', '#275f37'], caution: ['주의', '#fff0bc', '#6f5700'], urgent: ['임박', '#ffd8c2', '#8a3210'], today: ['오늘까지', '#ffc8bd', '#8a2015'], expired: ['만료', '#ead4d4', '#761d1d'], none: ['기한 미입력', '#e5e8e5', '#505852'] } as const;
export function FoodCard({ food, onPress }: { food: Food; onPress(): void }) {
  const level = expirationLevel(food.expirationDate); const [label, bg, color] = status[level];
  const amount = food.packageAmount === null ? `용량 미입력 × ${food.quantity}` : `${food.packageAmount}${food.packageUnit} × ${food.quantity}`;
  return <Pressable accessibilityRole="button" accessibilityLabel={`${food.name}, ${amount}, ${ddayText(food.expirationDate)}`} onPress={onPress} style={({ pressed }) => [styles.card, food.quantity === 0 && styles.zero, pressed && styles.pressed]}>
    <View style={styles.icon}><FoodLineIcon icon={food.icon} size={34} /></View><Text numberOfLines={1} style={styles.name}>{food.name}</Text><Text style={styles.amount}>{amount}</Text>
    <View style={[styles.badge, { backgroundColor: bg }]}><Text style={[styles.badgeText, { color }]}>{label}</Text></View><Text style={styles.dday}>{ddayText(food.expirationDate)}</Text>
  </Pressable>;
}
const styles = StyleSheet.create({ card: { width: 132, minHeight: 176, backgroundColor: '#fffdf8', borderRadius: 16, padding: 12, marginRight: 10, borderWidth: 1, borderColor: '#e2ddd0', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 }, zero: { opacity: 0.55, borderStyle: 'dashed' }, pressed: { transform: [{ scale: 0.98 }] }, icon: { width: 40, height: 40, marginBottom: 8, alignItems: 'center', justifyContent: 'center' }, name: { fontSize: 17, fontWeight: '800', color: '#28332b' }, amount: { fontSize: 13, color: '#657068', marginTop: 4, marginBottom: 10 }, badge: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 4 }, badgeText: { fontWeight: '700', fontSize: 12 }, dday: { fontSize: 13, fontWeight: '700', color: '#434d46', marginTop: 7 } });
