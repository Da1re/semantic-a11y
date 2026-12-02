const STORAGE_KEY = 'semantic-a11y:motion-paused';

function readSaved(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function readMotionPaused(): boolean {
  const saved = readSaved();
  if (saved === null) return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return saved === 'true';
}

export function saveMotionPaused(paused: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(paused));
  } catch {
    // 사생활 보호 모드처럼 저장소가 막혀 있어도 멈추기 자체는 동작해야 한다
  }
}
