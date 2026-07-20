export const UI_ICON = {
  fridge: 'kitchen', shopping: 'shopping_cart', expiration: 'event', settings: 'settings', inventory: 'menu', close: 'close', add: 'add', edit: 'edit', delete: 'delete', calendar: 'calendar_today', previousDay: 'history', warning: 'warning', expired: 'error', expand: 'expand_more', collapse: 'expand_less', increase: 'add', decrease: 'remove', search: 'search', filter: 'tune',
} as const;
export type MaterialIconName = typeof UI_ICON[keyof typeof UI_ICON];
// Keep alphabetically sorted and synchronized with the icon_names query in +html.tsx.
export const MATERIAL_ICON_NAMES = ['add', 'calendar_today', 'close', 'delete', 'edit', 'error', 'event', 'expand_less', 'expand_more', 'history', 'kitchen', 'menu', 'remove', 'search', 'settings', 'shopping_cart', 'tune', 'warning'] as const;
export function materialSymbolVariation(filled: boolean, size = 24, weight = 400): string { return `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${size}`; }
