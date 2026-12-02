import { useEffect } from 'react';
import { useMatches } from 'react-router';
import { toPageTitle } from '../models/page-title';

export function usePageTitle() {
  const matches = useMatches();
  const title = toPageTitle(matches.map((match) => match.handle));

  useEffect(() => {
    document.title = title;
  }, [title]);
}
