export const colors = {
  primary: '#0066cc', primaryFocus: '#0071e3', primaryOnDark: '#2997ff', ink: '#1d1d1f', muted: '#6e6e73',
  canvas: '#ffffff', parchment: '#f5f5f7', pearl: '#fafafc', dark: '#272729', black: '#000000', hairline: '#e0e0e0',
  danger: '#b42318', dangerSurface: '#fff1f0', warning: '#8a5a00', warningSurface: '#fff8e1', success: '#176b3a', disabled: '#7a7a7a',
} as const;
export const spacing = { xxs: 4, xs: 8, sm: 12, md: 17, lg: 24, xl: 32, xxl: 48, section: 80 } as const;
export const radius = { none: 0, xs: 5, sm: 8, md: 11, lg: 18, pill: 9999 } as const;
export const typography = {
  display: { fontFamily: 'system-ui', fontSize: 34, lineHeight: 40, fontWeight: '600' as const, letterSpacing: -0.37 },
  title: { fontFamily: 'system-ui', fontSize: 21, lineHeight: 25, fontWeight: '600' as const, letterSpacing: -0.23 },
  body: { fontFamily: 'system-ui', fontSize: 17, lineHeight: 25, fontWeight: '400' as const, letterSpacing: -0.37 },
  bodyStrong: { fontFamily: 'system-ui', fontSize: 17, lineHeight: 22, fontWeight: '600' as const, letterSpacing: -0.37 },
  caption: { fontFamily: 'system-ui', fontSize: 14, lineHeight: 20, fontWeight: '400' as const, letterSpacing: -0.22 },
  captionStrong: { fontFamily: 'system-ui', fontSize: 14, lineHeight: 18, fontWeight: '600' as const, letterSpacing: -0.22 },
} as const;
export const layout = { maxWidth: 768, gutter: 17, touchTarget: 44 } as const;
