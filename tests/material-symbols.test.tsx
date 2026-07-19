import { render } from '@testing-library/react-native';
import { AppIcon } from '@/components/app-icon';
import { MATERIAL_ICON_NAMES, materialSymbolVariation, UI_ICON } from '@/constants/material-icons';
import { colors, fontFamily, iconTokens, typography } from '@/styles/tokens';

describe('Material Symbols Rounded UI 체계', () => {
  test('활성 상태만 FILL 1을 사용한다', () => { expect(materialSymbolVariation(false)).toContain("'FILL' 0"); expect(materialSymbolVariation(true)).toContain("'FILL' 1"); });
  test('내비게이션과 기능 아이콘 이름이 중앙 매핑에 있다', () => { expect(UI_ICON).toMatchObject({ fridge: 'kitchen', shopping: 'shopping_cart', expiration: 'event', settings: 'settings', inventory: 'menu', close: 'close', warning: 'warning' }); });
  test('웹폰트 서브셋 목록은 중복 없이 정렬된다', () => { expect([...MATERIAL_ICON_NAMES]).toEqual([...new Set(MATERIAL_ICON_NAMES)].sort()); });
  test('기능 아이콘은 순수 검정이나 Action Blue가 아닌 무채색 토큰을 쓴다', () => { expect(iconTokens.default).toBe('#62666d'); expect(iconTokens.default).not.toBe('#000000'); expect(iconTokens.default).not.toBe(colors.primary); });
  test('Pretendard 텍스트와 컬러 이모지 폰트 역할을 분리한다', () => { expect(typography.body.fontFamily).toBe('Pretendard'); expect(fontFamily.emoji).toContain('Color Emoji'); expect(fontFamily.emoji).not.toContain('Pretendard'); });
  test('AppIcon은 Material Symbol 테스트 식별자를 제공한다', async () => { const screen = await render(<AppIcon name="x" />); expect(JSON.stringify(screen.toJSON())).toContain('material-symbol-close'); });
});
