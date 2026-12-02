import { createContext } from 'react';
import type { LocaleStore } from './locale-store';

export const LocaleStoreContext = createContext<LocaleStore | null>(null);
