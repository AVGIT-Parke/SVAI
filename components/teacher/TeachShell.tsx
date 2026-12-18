'use client';
import { SideSteps } from './TestSteps';
/* Teacher area frame (7D, 12-17). /teacher/login (TEACH-40) is the bare log-in page: no side menu, logos centred,
   gold Home top left (like SV-03). Every other teacher page sits inside the logged-in AreaShell. */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import AreaShell from '@/components/AreaShell';
import TeachCrumbs from '@/components/TeachCrumbs';
/* Sidebar order (William 12-18): Set up computers (done long before test day), Today's tests, then the 4 test-day steps, then Message SVAI */
const ITEMS = [{ href: '/teacher/stations', label: 'Set up computers' }, { href: '/teacher', label: 'Today\u2019s tests' }];

export default function TeachShell({ children }: { children: React.ReactNode }) {
  const path = usePathname() || '';
  const bare = path === '/teacher/login' || path === '/teacher/password';
  useEffect(() => { document.body.classList.toggle('oncontact', bare); return () => document.body.classList.remove('oncontact'); }, [bare]);
  if (bare) return (<><Link className="btn gold small tophome" href="/">Home</Link><TeachCrumbs /><main>{children}</main><div className="note anote">Draft for review &middot; sample data</div></>);
  return <AreaShell items={ITEMS} extra={<SideSteps />} who="Mr. Ravi Kumar" where="Teacher · Delhi Public School, Bengaluru East"><TeachCrumbs />{children}</AreaShell>;
}
