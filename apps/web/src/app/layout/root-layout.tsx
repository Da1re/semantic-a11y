import { LocaleStoreProvider } from '@/app/i18n';
import { MotionStoreProvider } from '@/app/mascot';
import { ThemeStoreProvider } from '@/app/theme';
import { LayoutShell } from './layout-shell';

export function RootLayout() {
  return (
    <LocaleStoreProvider>
      <ThemeStoreProvider>
        <MotionStoreProvider>
          <LayoutShell />
        </MotionStoreProvider>
      </ThemeStoreProvider>
    </LocaleStoreProvider>
  );
}
