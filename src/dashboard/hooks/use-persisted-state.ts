import { useState } from "preact/hooks";

export function usePersistedState(
  key: string,
  initial: string,
  override = "",
): [string, (value: string) => void] {
  // A non-empty override (e.g. a site id from the URL hash) wins and is persisted.
  const [value, setValue] = useState(() => {
    if (override) localStorage.setItem(key, override);
    return override || (localStorage.getItem(key) ?? initial);
  });
  const set = (next: string) => {
    localStorage.setItem(key, next);
    setValue(next);
  };
  return [value, set];
}
