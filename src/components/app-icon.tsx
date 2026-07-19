import { UI_ICON } from '@/constants/material-icons';
import { MaterialSymbol } from './material-symbol';
import { iconTokens } from '@/styles/tokens';
export type AppIconName = 'refrigerator' | 'cart' | 'calendar' | 'settings' | 'list' | 'plus' | 'minus' | 'x' | 'pencil' | 'trash' | 'chevronDown' | 'chevronUp' | 'warning';
const APP_ICON: Record<AppIconName, Parameters<typeof MaterialSymbol>[0]['name']> = { refrigerator: UI_ICON.fridge, cart: UI_ICON.shopping, calendar: UI_ICON.expiration, settings: UI_ICON.settings, list: UI_ICON.inventory, plus: UI_ICON.add, minus: UI_ICON.decrease, x: UI_ICON.close, pencil: UI_ICON.edit, trash: UI_ICON.delete, chevronDown: UI_ICON.expand, chevronUp: UI_ICON.collapse, warning: UI_ICON.warning };
export function AppIcon({ name, size = iconTokens.size, color = iconTokens.default, filled = false }: { name: AppIconName; size?: number; color?: string; strokeWidth?: number; filled?: boolean }) { return <MaterialSymbol name={APP_ICON[name]} size={size} color={color} filled={filled} testID={`material-symbol-${APP_ICON[name]}`} />; }
