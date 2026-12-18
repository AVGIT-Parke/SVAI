'use client';
/* Slide-in panel from the right. Drawn at the page's top level so the screen's zoom-in motion can't trap it. */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
export default function SidePanel({ open, wide, children }: { open: boolean; wide?: boolean; children: React.ReactNode }) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => setEl(document.body), []);
  if (!el) return null;
  return createPortal(<aside className={'spanel' + (wide ? ' wide' : '') + (open ? ' open' : '')} aria-hidden={!open}>{children}</aside>, el);
}
