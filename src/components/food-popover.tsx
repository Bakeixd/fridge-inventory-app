import { StyleSheet, Text, View } from 'react-native';
import { CATEGORY_LABEL, LOCATION_LABEL } from '@/constants/app';
import { colors, radius, spacing, typography } from '@/styles/tokens';
import { Food } from '@/types/models';
import { expirationLevel, expirationStatusText } from '@/utils/date';
import { AnchorRect } from './food-popover-types';

export function FoodPopover({ visible, food, describedBy }: { visible: boolean; food: Food; anchor: AnchorRect | null; describedBy: string; onMouseEnter(): void; onMouseLeave(): void; onClose(): void }) {
  if (!visible) return null;
  const amount = food.packageAmount !== null && food.packageUnit ? `${food.packageAmount}${food.packageUnit}` : null;
  const level = expirationLevel(food.expirationDate);
  const urgent = level === 'expired' || level === 'today' || level === 'urgent';
  return <View nativeID={describedBy} accessibilityRole="summary" style={styles.popover}><View style={styles.heading}><Text style={styles.emoji}>{food.icon}</Text><Text style={styles.name}>{food.name}</Text></View><Text style={[styles.status, urgent && styles.statusUrgent]}>유통기한 상태: {expirationStatusText(food.expirationDate)}</Text><Text style={styles.line}>{CATEGORY_LABEL[food.category]} · 수량 {food.quantity}</Text><Text style={styles.line}>{LOCATION_LABEL[food.location]}</Text>{amount ? <Text style={styles.line}>포장 용량 {amount}</Text> : null}{food.purchaseDate ? <Text style={styles.line}>구입일 {food.purchaseDate}</Text> : null}{food.expirationDate ? <Text style={styles.line}>유통기한 {food.expirationDate}</Text> : null}{food.memo ? <Text style={styles.line}>메모 {food.memo}</Text> : null}</View>;
}
const styles = StyleSheet.create({ popover: { position: 'absolute', zIndex: 100, width: 260, padding: spacing.sm, borderRadius: radius.md, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.ink }, heading: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs }, emoji: { fontSize: 34 }, name: { ...typography.bodyStrong, color: colors.canvas }, line: { ...typography.caption, color: '#cccccc', marginTop: 2 }, status: { ...typography.captionStrong, color: colors.primaryOnDark, marginTop: spacing.xs }, statusUrgent: { color: '#ffb4a9' } });
