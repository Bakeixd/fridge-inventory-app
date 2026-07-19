import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Food } from '@/types/models';
import { FoodCard } from './food-card';
import { LOCATION_LABEL, LOCATIONS } from '@/constants/app';

function Section({ location, foods, onFood }: { location: typeof LOCATIONS[number]; foods: Food[]; onFood(food: Food): void }) { return <View style={styles.section}><View style={styles.sectionHead}><Text style={styles.sectionTitle}>{LOCATION_LABEL[location]}</Text><Text style={styles.count}>{foods.length}</Text></View>{foods.length ? <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>{foods.map(food => <FoodCard key={food.id} food={food} onPress={() => onFood(food)} />)}</ScrollView> : <Text style={styles.empty}>등록된 음식이 없습니다.</Text>}</View> }
export function Refrigerator({ foods, onFood }: { foods: Food[]; onFood(food: Food): void }) {
  const { width } = useWindowDimensions(); const doorBelow = width < 700;
  const main = LOCATIONS.filter(location => location !== 'door');
  return <View style={[styles.shell, !doorBelow && styles.wide]}><View style={styles.body}>{main.map(location => <Section key={location} location={location} foods={foods.filter(food => food.location === location)} onFood={onFood} />)}</View><View style={[styles.door, doorBelow && styles.doorBelow]}><Section location="door" foods={foods.filter(food => food.location === 'door')} onFood={onFood} /></View></View>;
}
const styles = StyleSheet.create({ shell: { borderRadius: 24, borderWidth: 3, borderColor: '#9ea69e', backgroundColor: '#edf0e9', padding: 8, overflow: 'hidden' }, wide: { flexDirection: 'row' }, body: { flex: 1, minWidth: 0 }, door: { width: 180, borderLeftWidth: 2, borderLeftColor: '#aeb5ad' }, doorBelow: { width: '100%', borderLeftWidth: 0, borderTopWidth: 3, borderTopColor: '#aeb5ad' }, section: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#c5cbc3', minHeight: 112 }, sectionHead: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 10 }, sectionTitle: { fontSize: 17, fontWeight: '800', color: '#344039' }, count: { minWidth: 24, textAlign: 'center', borderRadius: 12, overflow: 'hidden', backgroundColor: '#d2d9d0', color: '#526057' }, row: { paddingRight: 4 }, empty: { color: '#7a847c', paddingVertical: 20, textAlign: 'center' } });
