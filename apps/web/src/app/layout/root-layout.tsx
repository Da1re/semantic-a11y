import { LocaleStoreProvider } from '@/app/i18n';
import { MotionStoreProvider } from '@/app/mascot';
import { LayoutShell } from './layout-shell';

export function RootLayout() {
  return (
    <LocaleStoreProvider>
      <MotionStoreProvider>
        <LayoutShell />
      </MotionStoreProvider>
    </LocaleStoreProvider>
  );
}
