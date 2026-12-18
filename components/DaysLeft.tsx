'use client';
import { useEffect, useState } from 'react';
export default function DaysLeft() {
  const [left, setLeft] = useState<string>('');
  useEffect(() => { const d = Math.ceil((new Date('2027-01-10T00:00:00+05:30').getTime() - Date.now()) / 864e5); setLeft(d > 0 ? String(d) : 'Open'); }, []);
  return (<div className="count"><b>{left || ' '}</b><small>days until testing opens</small></div>);
}
