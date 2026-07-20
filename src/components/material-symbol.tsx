import { Text } from 'react-native';
import { MaterialSymbolProps } from './material-symbol.web';
import { iconTokens } from '@/styles/tokens';
export function MaterialSymbol({ name, size = iconTokens.size, color = iconTokens.default, label, testID }: MaterialSymbolProps) { return <Text testID={testID} accessibilityLabel={label} accessibilityElementsHidden={!label} style={{ fontSize: size, color }}>{name}</Text>; }
