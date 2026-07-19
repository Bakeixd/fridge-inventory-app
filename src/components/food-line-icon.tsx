import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { FoodIconKey } from '@/types/models';
import { colors } from '@/styles/tokens';

export function FoodLineIcon({ icon, size = 32, color = colors.ink, strokeWidth = 1.8 }: { icon: FoodIconKey; size?: number; color?: string; strokeWidth?: number }) {
  const common = { fill: 'none', stroke: color, strokeWidth, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return <Svg width={size} height={size} viewBox="0 0 24 24" focusable={false}>
    {icon === 'dumpling' ? <><Path {...common} d="M4 15c1-5 4-8 8-8s7 3 8 8c-2 2-5 3-8 3s-6-1-8-3Z" /><Path {...common} d="m8 9 1 3m3-5v4m4-2-1 3" /></> : null}
    {icon === 'milk' ? <><Path {...common} d="m8 3 8 0 2 4v14H6V7l2-4Z" /><Line {...common} x1="6" y1="8" x2="18" y2="8" /><Path {...common} d="M9 13c2-2 4-2 6 0" /></> : null}
    {icon === 'egg' ? <Path {...common} d="M12 3c-3 0-6 7-6 11a6 6 0 0 0 12 0c0-4-3-11-6-11Z" /> : null}
    {icon === 'meat' ? <><Path {...common} d="M5 7c3-4 10-4 14 0 2 3 0 8-4 10-4 2-10 1-11-3-1-3-1-5 1-7Z" /><Circle {...common} cx="14" cy="10" r="2" /></> : null}
    {icon === 'chicken' ? <><Path {...common} d="M8 16c-3-2-3-6 0-9s7-2 9 1 1 7-2 9c-2 1-5 1-7-1Z" /><Path {...common} d="m7 16-3 3m0-3 3 3" /></> : null}
    {icon === 'fish' ? <><Path {...common} d="M4 12c3-4 8-6 13-3l3-2-1 5 1 5-3-2c-5 3-10 1-13-3Z" /><Circle cx="15" cy="11" r=".8" fill={color} /></> : null}
    {icon === 'shrimp' ? <><Path {...common} d="M18 5c-7-2-12 2-11 7 1 4 6 5 9 2 2-2 1-5-2-5-2 0-3 2-2 3" /><Path {...common} d="m18 5 2 3-3 1" /></> : null}
    {icon === 'carrot' ? <><Path {...common} d="M8 8c3 0 6 3 6 6l-6 7c-2-4-3-8 0-13Z" /><Path {...common} d="M9 7c0-3 2-4 4-4m-3 4c2-2 5-2 7-1" /></> : null}
    {icon === 'vegetable' ? <><Path {...common} d="M12 21c-5-3-7-8-5-12 3 0 5 1 6 3 1-3 3-5 6-6 2 6-1 12-7 15Z" /><Path {...common} d="M12 20V11" /></> : null}
    {icon === 'fruit' ? <><Circle {...common} cx="12" cy="13" r="7" /><Path {...common} d="M12 6c0-2 1-3 3-4m-2 4c2-2 4-2 6-1" /></> : null}
    {icon === 'bread' ? <><Path {...common} d="M5 10c0-4 3-6 7-6s7 2 7 6v9H5v-9Z" /><Path {...common} d="M9 8h.01m3-1h.01m3 1h.01" /></> : null}
    {icon === 'cheese' ? <><Path {...common} d="m4 10 14-5 2 14H4v-9Z" /><Circle {...common} cx="15" cy="13" r="1" /><Circle {...common} cx="9" cy="16" r="1" /></> : null}
    {icon === 'burger' ? <><Path {...common} d="M5 9c1-4 13-4 14 0H5Zm0 6h14m-13 4h12" /><Path {...common} d="m6 12 3 2 3-2 3 2 3-2" /></> : null}
    {icon === 'pizza' ? <><Path {...common} d="m12 3 8 18H4L12 3Z" /><Path {...common} d="M6 17h12" /><Circle {...common} cx="11" cy="12" r="1" /><Circle {...common} cx="14" cy="8" r="1" /></> : null}
    {icon === 'iceCream' ? <><Path {...common} d="M8 10h8l-4 11-4-11Z" /><Path {...common} d="M7 9a5 5 0 0 1 10 0H7Z" /></> : null}
    {icon === 'drink' ? <><Path {...common} d="M6 7h12l-1 14H7L6 7Z" /><Path {...common} d="m13 7 3-5m-8 9h8" /></> : null}
    {icon === 'sauce' ? <><Path {...common} d="M9 3h6v4l2 3v11H7V10l2-3V3Z" /><Line {...common} x1="9" y1="13" x2="15" y2="13" /></> : null}
    {icon === 'grain' ? <><Path {...common} d="M12 21V4m0 5c-3 0-5-2-5-4 3 0 5 2 5 4Zm0 5c3 0 5-2 5-4-3 0-5 2-5 4Zm0 5c-3 0-5-2-5-4 3 0 5 2 5 4Z" /></> : null}
    {icon === 'bean' ? <Path {...common} d="M15 4c5 2 5 9 1 14-3 4-9 3-10-1-1-3 2-5 5-5 3 0 5-3 4-8Z" /> : null}
    {icon === 'snack' ? <><Path {...common} d="m7 3 10 0 2 18H5L7 3Z" /><Path {...common} d="M8 8c3 2 5 2 8 0m-7 6h6" /></> : null}
    {icon === 'meal' ? <><Circle {...common} cx="12" cy="13" r="7" /><Circle {...common} cx="12" cy="13" r="3" /><Line {...common} x1="3" y1="4" x2="3" y2="21" /><Line {...common} x1="21" y1="4" x2="21" y2="21" /></> : null}
    {icon === 'food' ? <><Rect {...common} x="5" y="6" width="14" height="14" rx="3" /><Path {...common} d="M9 6V4h6v2M8 12h8m-8 4h5" /></> : null}
  </Svg>;
}
