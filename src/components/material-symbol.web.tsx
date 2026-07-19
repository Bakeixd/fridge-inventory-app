import { CSSProperties } from 'react';
import { materialSymbolVariation, MaterialIconName } from '@/constants/material-icons';
import { iconTokens } from '@/styles/tokens';
export type MaterialSymbolProps = { name: MaterialIconName; size?: number; filled?: boolean; weight?: number; color?: string; label?: string; testID?: string };
export function MaterialSymbol({ name, size = iconTokens.size, filled = false, weight = iconTokens.weight, color = iconTokens.default, label, testID }: MaterialSymbolProps) {
  const style: CSSProperties = { fontFamily: 'Material Symbols Rounded', fontWeight: 'normal', fontStyle: 'normal', fontSize: size, lineHeight: 1, letterSpacing: 'normal', textTransform: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', direction: 'ltr', color, fontFeatureSettings: 'liga', WebkitFontFeatureSettings: 'liga', WebkitFontSmoothing: 'antialiased', fontVariationSettings: materialSymbolVariation(filled, size, weight) };
  return <span className="material-symbols-rounded" data-testid={testID} aria-hidden={label ? undefined : true} aria-label={label} style={style}>{name}</span>;
}
