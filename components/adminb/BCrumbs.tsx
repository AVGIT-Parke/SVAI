'use client';
/* Version B trail: "SVAI master dashboard > Action dashboard > Stage 1 Invitation", plus the draft page-number tag. */
import { usePathname } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import { MASTER, whereB } from '@/lib/adminNavB';
export default function BCrumbs() {
  const path = usePathname() || '';
  const { sec, item } = whereB(path);
  const m = 'SVAI master dashboard';
  const trail = !sec ? [{ label: m }] : [{ label: m, href: MASTER.href }, item ? { label: sec.label, href: sec.href } : { label: sec.label },
    ...(item ? [{ label: (item.stage ? item.stage + ' · ' : '') + item.label }] : [])];
  const code = item?.code || sec?.code || MASTER.code;
  return <>{<Crumbs items={trail} />}<span className="pgtag" title="Page number (draft only)">{code} · B</span></>;
}
