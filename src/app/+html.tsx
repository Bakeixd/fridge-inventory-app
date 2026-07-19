import { PropsWithChildren } from 'react';
import { ScrollViewStyleReset } from 'expo-router/html';

export default function Root({ children }: PropsWithChildren) {
  return <html lang="ko"><head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" /><ScrollViewStyleReset /><style dangerouslySetInnerHTML={{ __html: `html,body,#root{min-height:100%;margin:0;background:#f5f5f7;color:#1d1d1f;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}html,body{overflow-x:hidden}*{box-sizing:border-box}*:focus-visible{outline:2px solid #0071e3!important;outline-offset:2px}@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}` }} /></head><body>{children}</body></html>;
}
