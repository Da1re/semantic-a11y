import { useEffect } from 'react';
import { useMatches } from 'react-router';
import { useLocaleStore } from '@/app/i18n';
import { toPageTitle } from '../models/page-title';

export function usePageTitle() {
  const matches = useMatches();
  const locale = useLocaleStore((state) => state.locale);
  const title = toPageTitle(
    matches.map((match) => match.handle),
    locale,
  );

  useEffect(() => {
    document.title = title;
  }, [title]);
}
