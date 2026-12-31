import { useCallback, useRef, useState } from 'react';

const LIMIT = 60;

/** Estado con deshacer/rehacer. Durante un arrastre se usa `live` y al soltar `commit` guarda un solo paso. */
export function useHistory<T>(initial: T) {
  const [state, setState] = useState(initial);
  const current = useRef(initial);
  const saved = useRef(initial);
  const past = useRef<T[]>([]);
  const future = useRef<T[]>([]);
  const [, bump] = useState(0);

  const show = useCallback((next: T) => { current.current = next; setState(next); }, []);
  const live = show;
  const commit = useCallback(() => {
    if (current.current === saved.current) return;
    past.current = [...past.current, saved.current].slice(-LIMIT);
    future.current = [];
    saved.current = current.current;
    bump((n) => n + 1);
  }, []);
  const set = useCallback((next: T) => { show(next); commit(); }, [show, commit]);
  const travel = useCallback((from: { current: T[] }, to: { current: T[] }) => {
    commit();
    const next = from.current[from.current.length - 1];
    if (next === undefined) return;
    from.current = from.current.slice(0, -1);
    to.current = [...to.current, saved.current];
    saved.current = next;
    show(next);
  }, [commit, show]);

  return {
    state, current, live, commit, set,
    undo: useCallback(() => travel(past, future), [travel]),
    redo: useCallback(() => travel(future, past), [travel]),
    canUndo: past.current.length > 0,
    canRedo: future.current.length > 0
  };
}
