'use client';
/* Version C trail, short form (William 12-13): "SVAI-MDB > Action Dashboard > Stage 1 Invitation", plus the draft page tag. */
import { usePathname } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import { MASTER, whereC } from '@/lib/adminNavC';
const cap = (s: string) => s.replace(/\b(dashboard)\b/, 'Dashboard');
export default function CCrumbs() {
  const path = usePathname() || '';
  const { sec, item } = whereC(path);
  const trail = !sec ? [{ label: 'SVAI-MDB' }] : [{ label: 'SVAI-MDB', href: MASTER.href }, item ? { label: cap(sec.label), href: sec.href } : { label: cap(sec.label) },
    ...(item ? [{ label: (item.stage && item.stage !== 'Misc' ? item.stage + ' ' : '') + item.label }] : [])];
  return <>{<Crumbs items={trail} />}<span className="pgtag" title="Page number (draft only)">{item?.code || sec?.code || MASTER.code} · C</span></>;
}
