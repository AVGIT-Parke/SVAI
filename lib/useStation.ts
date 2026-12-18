'use client';
import { useEffect, useState } from 'react';
import { getLab, getMine } from './station';

/* live view of the draft station data (updates when any screen changes it) */
export function useStation() {
  const [s, set] = useState<{ mine: number | null; count: number; taken: number[]; on: number[]; ready: boolean }>({ mine: null, count: 30, taken: [], on: [], ready: false });
  useEffect(() => {
    const up = () => { const l = getLab(); set({ mine: getMine(), count: l.count, taken: l.taken, on: l.on || [], ready: true }); };
    up(); addEventListener('svaistation', up); return () => removeEventListener('svaistation', up);
  }, []);
  return s;
}
