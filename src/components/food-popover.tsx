import { StyleSheet, Text, View } from 'react-native';
import { CATEGORY_LABEL, LOCATION_LABEL } from '@/constants/app';
import { colors, radius, spacing, typography } from '@/styles/tokens';
import { Food } from '@/types/models';
import { ddayText, expirationLevel } from '@/utils/date';

import { AnchorRect } from './food-popover-types';
export function FoodPopover({ visible, food, describedBy }: { visible: boolean; food: Food; anchor: AnchorRect | null; describedBy: string; onMouseEnter(): void; onMouseLeave(): void; onClose(): void }) {
  if (!visible) return null; const amount = food.packageAmount !== null && food.packageUnit ? `${food.packageAmount}${food.packageUnit}` : null;
  return <View nativeID={describedBy} accessibilityRole="summary" style={styles.popover}><Text style={styles.name}>{food.name}</Text><Text style={styles.line}>{CATEGORY_LABEL[food.category]} · 수량 {food.quantity}</Text><Text style={styles.line}>{LOCATION_LABEL[food.location]}</Text>{amount ? <Text style={styles.line}>포장 용량 {amount}</Text> : null}{food.purchaseDate ? <Text style={styles.line}>구입일 {food.purchaseDate}</Text> : null}{food.expirationDate ? <Text style={styles.line}>유통기한 {food.expirationDate}</Text> : null}<Text style={styles.status}>상태: {statusLabel(expirationLevel(food.expirationDate))} · {ddayText(food.expirationDate)}</Text>{food.memo ? <Text style={styles.line}>메모 {food.memo}</Text> : null}</View>;
}
function statusLabel(level: ReturnType<typeof expirationLevel>): string { return { free: '여유', caution: '주의', urgent: '임박', today: '오늘까지', expired: '만료', none: '기한 미입력' }[level]; }
const styles = StyleSheet.create({ popover: { position: 'absolute', zIndex: 100, width: 260, padding: spacing.sm, borderRadius: radius.md, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.ink }, name: { ...typography.bodyStrong, color: colors.canvas }, line: { ...typography.caption, color: '#cccccc', marginTop: 2 }, status: { ...typography.captionStrong, color: colors.primaryOnDark, marginTop: spacing.xs } });
