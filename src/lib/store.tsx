import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { dayKey, type Progress } from './progress';
import { loadProgress, saveProgress } from './storage';

/** The test tools can jump ahead in time. On in development, or by adding ?dev=1 to the address. */
export const devTools = import.meta.env.DEV || import.meta.env.VITE_PREVIEW === '1' || new URLSearchParams(location.search).has('dev');

interface Store {
  progress: Progress;
  today: string;
  saved: boolean; // false when the browser refuses to store progress
  update: (change: (p: Progress) => Progress) => void;
  skipDay: () => void;
}
const Context = createContext<Store | null>(null);

const OFFSET = 'wilddex.testDays';
const readOffset = () => { try { return devTools ? Number(localStorage.getItem(OFFSET)) || 0 : 0; } catch { return 0; } };
const dayWith = (offset: number) => { const d = new Date(); d.setDate(d.getDate() + offset); return dayKey(d); };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(loadProgress);
  const [saved, setSaved] = useState(true);
  const [offset, setOffset] = useState(readOffset);
  const [today, setToday] = useState(() => dayWith(offset));

  // Notice a new day if the app was left open past midnight.
  useEffect(() => {
    const check = () => setToday(dayWith(offset));
    check();
    const timer = setInterval(check, 30_000);
    document.addEventListener('visibilitychange', check);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', check); };
  }, [offset]);

  // Keep two open tabs in step.
  useEffect(() => {
    const sync = (e: StorageEvent) => { if (e.key === 'wilddex.progress') setProgress(loadProgress()); };
    addEventListener('storage', sync);
    return () => removeEventListener('storage', sync);
  }, []);

  const update = useCallback((change: (p: Progress) => Progress) => {
    setProgress((old) => {
      const next = change(old);
      if (next !== old) setSaved(saveProgress(next));
      return next;
    });
  }, []);

  const skipDay = () => {
    try { localStorage.setItem(OFFSET, String(offset + 1)); } catch { /* still works until reload */ }
    setOffset(offset + 1);
  };
  return <Context.Provider value={{ progress, today, saved, update, skipDay }}>{children}</Context.Provider>;
}

export function useStore(): Store {
  const store = useContext(Context);
  if (!store) throw new Error('useStore must be used inside StoreProvider');
  return store;
}
