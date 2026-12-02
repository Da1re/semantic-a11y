import { createContext } from 'react';
import type { ThemeStore } from './theme-store';

export const ThemeStoreContext = createContext<ThemeStore | null>(null);
