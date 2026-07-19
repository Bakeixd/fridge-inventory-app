import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CATEGORY_LABEL, LOCATION_LABEL, NEW_FOOD_LOCATIONS } from '@/constants/app';
import { colors, layout, radius, spacing, typography } from '@/styles/tokens';
import { Food, FoodLocation } from '@/types/models';
import { daysUntil, expirationStatusText } from '@/utils/date';
import { AppIcon } from './app-icon';

function expiryRank(food: Food): number {
  if (!food.expirationDate) return Number.MAX_SAFE_INTEGER;
  return daysUntil(food.expirationDate);
}

export function sortInventory(foods: Food[]): Food[] {
  return [...foods].sort((a, b) => expiryRank(a) - expiryRank(b)
    || (a.expirationDate ?? '9999-99-99').localeCompare(b.expirationDate ?? '9999-99-99')
    || a.name.localeCompare(b.name, 'ko'));
}

export function inventorySummary(foods: Food[]): { kinds: number; quantity: number } {
  return { kinds: foods.length, quantity: foods.reduce((total, food) => total + food.quantity, 0) };
}

export function expirationSummary(foods: Food[]): { expired: number; withinThreeDays: number } {
  return foods.reduce((summary, food) => {
    if (!food.expirationDate) return summary;
    const days = daysUntil(food.expirationDate);
    if (days < 0) summary.expired += 1;
    else if (days <= 3) summary.withinThreeDays += 1;
    return summary;
  }, { expired: 0, withinThreeDays: 0 });
}

function Group({ location, foods, onFood, initiallyOpen = false }: { location: FoodLocation; foods: Food[]; onFood(food: Food): void; initiallyOpen?: boolean }) {
  const [open, setOpen] = useState(initiallyOpen);
  const panelId = `inventory-${location}`;
  const summary = inventorySummary(foods);
  const label = location === 'door' ? '기존 문 수납 항목' : LOCATION_LABEL[location];
  return <View style={styles.group}>
    <Pressable accessibilityRole="button" accessibilityLabel={`${label} 목록`} accessibilityState={{ expanded: open }} aria-controls={panelId} onPress={() => setOpen(value => !value)} style={({ pressed }) => [styles.header, pressed && styles.pressed]}>
      <View style={styles.headerText}><Text style={styles.title}>{label}</Text><Text style={styles.summary}>{summary.kinds}종 · 총 {summary.quantity}개</Text></View>
      <AppIcon name={open ? 'chevronUp' : 'chevronDown'} color={colors.primary} />
    </Pressable>
    {open ? <View nativeID={panelId} style={styles.panel}>{foods.length ? sortInventory(foods).map(food => <Pressable key={food.id} accessibilityRole="button" accessibilityLabel={`${food.name} 상세 보기`} onPress={() => onFood(food)} style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
      <View style={styles.icon}><Text style={styles.emoji}>{food.icon}</Text></View>
      <View style={styles.copy}><Text style={styles.name}>{food.name}</Text><Text style={styles.meta}>{CATEGORY_LABEL[food.category]} · 수량 {food.quantity}{food.packageAmount !== null && food.packageUnit ? ` · ${food.packageAmount}${food.packageUnit}` : ''}</Text><Text style={styles.meta}>{expirationStatusText(food.expirationDate)}{food.expirationDate ? ` · ${food.expirationDate}` : ''}</Text></View>
      <Text style={styles.detail}>상세 ›</Text>
    </Pressable>) : <Text style={styles.empty}>등록된 음식이 없습니다.</Text>}</View> : null}
  </View>;
}

export function InventoryList({ foods, onFood }: { foods: Food[]; onFood(food: Food): void }) {
  const locations: FoodLocation[] = [...NEW_FOOD_LOCATIONS];
  const summary = expirationSummary(foods);
  if (foods.some(food => food.location === 'door')) locations.push('door');
  return <View style={styles.wrap}>
    <View accessibilityLabel={`만료 ${summary.expired}개, 3일 이내 ${summary.withinThreeDays}개`} style={styles.expirySummary}>
      <AppIcon name="warning" color={colors.danger} size={20} />
      <Text style={styles.expirySummaryText}>만료 {summary.expired}개 · 3일 이내 {summary.withinThreeDays}개</Text>
    </View>
    {locations.map((location, index) => <Group key={location} location={location} foods={foods.filter(food => food.location === location)} onFood={onFood} initiallyOpen={index === 0} />)}
  </View>;
}

export function InventoryAccordion({ foods, onFood }: { foods: Food[]; onFood(food: Food): void }) {
  return <View><View style={styles.intro}><Text style={styles.heading}>냉장고 전체 목록</Text><Text style={styles.introText}>위치별 수량과 유통기한을 정확하게 확인하세요.</Text></View><InventoryList foods={foods} onFood={onFood} /></View>;
}

const styles = StyleSheet.create({ wrap: { gap: spacing.xs }, intro: { marginBottom: spacing.sm }, heading: { ...typography.title, color: colors.ink }, introText: { ...typography.caption, color: colors.muted, marginTop: spacing.xxs }, expirySummary: { minHeight: layout.touchTarget, flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.sm, borderRadius: radius.md, backgroundColor: colors.dangerSurface }, expirySummaryText: { ...typography.captionStrong, color: colors.danger }, group: { borderWidth: 1, borderColor: colors.hairline, borderRadius: radius.lg, backgroundColor: colors.canvas, overflow: 'hidden' }, header: { minHeight: 64, paddingHorizontal: spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, headerText: { flex: 1 }, title: { ...typography.bodyStrong, color: colors.ink }, summary: { ...typography.caption, color: colors.muted, marginTop: 2 }, pressed: { transform: [{ scale: 0.99 }] }, panel: { borderTopWidth: 1, borderTopColor: colors.hairline }, row: { minHeight: 76, padding: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.hairline }, rowPressed: { backgroundColor: colors.parchment }, icon: { width: layout.touchTarget, height: layout.touchTarget, alignItems: 'center', justifyContent: 'center' }, emoji: { fontSize: 30 }, copy: { flex: 1, minWidth: 0 }, name: { ...typography.bodyStrong, color: colors.ink }, meta: { ...typography.caption, color: colors.muted, marginTop: 2 }, detail: { ...typography.caption, color: colors.primary }, empty: { ...typography.body, color: colors.muted, padding: spacing.lg, textAlign: 'center' } });
