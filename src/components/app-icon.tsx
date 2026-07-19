import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';
import { colors } from '@/styles/tokens';

export type AppIconName = 'refrigerator' | 'cart' | 'calendar' | 'settings' | 'list' | 'plus' | 'x' | 'pencil' | 'trash' | 'chevronDown' | 'chevronUp' | 'warning';

export function AppIcon({ name, size = 22, color = colors.ink, strokeWidth = 1.8 }: { name: AppIconName; size?: number; color?: string; strokeWidth?: number }) {
  const common = { fill: 'none', stroke: color, strokeWidth, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return <Svg testID={`app-icon-${name}`} width={size} height={size} viewBox="0 0 24 24" focusable={false}>
    {name === 'refrigerator' ? <><Rect {...common} x="6" y="2" width="12" height="20" rx="2" /><Line {...common} x1="6" y1="9" x2="18" y2="9" /><Line {...common} x1="9" y1="5" x2="9" y2="7" /><Line {...common} x1="9" y1="12" x2="9" y2="15" /></> : null}
    {name === 'cart' ? <><Path {...common} d="M3 4h2l2 11h10l3-8H6" /><Circle {...common} cx="9" cy="20" r="1" /><Circle {...common} cx="17" cy="20" r="1" /></> : null}
    {name === 'calendar' ? <><Rect {...common} x="3" y="5" width="18" height="16" rx="2" /><Line {...common} x1="3" y1="10" x2="21" y2="10" /><Line {...common} x1="8" y1="3" x2="8" y2="7" /><Line {...common} x1="16" y1="3" x2="16" y2="7" /><Circle {...common} cx="15" cy="16" r="3" /><Line {...common} x1="15" y1="14.5" x2="15" y2="16" /><Line {...common} x1="15" y1="16" x2="16.2" y2="17" /></> : null}
    {name === 'settings' ? <><Circle {...common} cx="12" cy="12" r="3" /><Path {...common} d="M19 13.5v-3l-2-.7-.7-1.7.9-1.9-2.1-2.1-1.9.9-1.7-.7L10.5 2h-3l-.7 2.3-1.7.7-1.9-.9-2.1 2.1.9 1.9-.7 1.7-2.3.7v3l2.3.7.7 1.7-.9 1.9 2.1 2.1 1.9-.9 1.7.7.7 2.3h3l.7-2.3 1.7-.7 1.9.9 2.1-2.1-.9-1.9.7-1.7 2.3-.7Z" transform="translate(2) scale(.83)" /></> : null}
    {name === 'list' ? <><Line {...common} x1="8" y1="6" x2="21" y2="6" /><Line {...common} x1="8" y1="12" x2="21" y2="12" /><Line {...common} x1="8" y1="18" x2="21" y2="18" /><Circle cx="4" cy="6" r="1" fill={color} /><Circle cx="4" cy="12" r="1" fill={color} /><Circle cx="4" cy="18" r="1" fill={color} /></> : null}
    {name === 'plus' ? <><Line {...common} x1="12" y1="5" x2="12" y2="19" /><Line {...common} x1="5" y1="12" x2="19" y2="12" /></> : null}
    {name === 'x' ? <><Line {...common} x1="5" y1="5" x2="19" y2="19" /><Line {...common} x1="19" y1="5" x2="5" y2="19" /></> : null}
    {name === 'pencil' ? <><Path {...common} d="m4 20 4-1 11-11-3-3L5 16l-1 4Z" /><Line {...common} x1="14" y1="7" x2="17" y2="10" /></> : null}
    {name === 'trash' ? <><Path {...common} d="M5 7h14m-11 0 1 14h6l1-14M9 4h6l1 3H8l1-3Z" /></> : null}
    {name === 'chevronDown' ? <Polyline {...common} points="6 9 12 15 18 9" /> : null}
    {name === 'chevronUp' ? <Polyline {...common} points="6 15 12 9 18 15" /> : null}
    {name === 'warning' ? <><Path {...common} d="M12 3 2 21h20L12 3Z" /><Line {...common} x1="12" y1="9" x2="12" y2="14" /><Circle cx="12" cy="17.5" r="1" fill={color} /></> : null}
  </Svg>;
}
