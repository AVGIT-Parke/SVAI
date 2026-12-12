'use client';
/* DESIGN.md section 4: "Start registration" sits level with "Register your school" in the left menu,
   centre to centre, at any screen size, never pushed below the screen. */
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Arrow from './Arrow';

export default function AlignedStart() {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const bt = ref.current!;
    const align = () => {
      const menu = document.querySelector('#menu a[data-p=register]'); const inn = bt.closest<HTMLElement>('.in');
      if (!menu || !inn) return;
      inn.style.animation = 'none'; bt.style.top = '0px';
      const a = menu.getBoundingClientRect(), b = bt.getBoundingClientRect();
      let d = a.top + a.height / 2 - (b.top + b.height / 2); d = Math.max(0, Math.min(d, innerHeight - 24 - b.bottom));
      bt.style.top = Math.round(d) + 'px'; void inn.offsetWidth; inn.style.animation = '';
    };
    align(); addEventListener('resize', align); document.fonts?.ready.then(align);
    return () => removeEventListener('resize', align);
  }, []);
  return (<Link ref={ref} className="btn gold" href="/register" style={{ position: 'relative' }}>Start registration <Arrow /></Link>);
}
