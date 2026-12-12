'use client';
/* Principal area frame: the menu and the name top right follow who is logged in (Principal or Administrator). */
import AreaShell, { AreaItem } from './AreaShell';
import PrinCrumbs from './PrinCrumbs';
import { useRole, ADMIN } from '@/lib/useRole';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
export default function PrinShell({ items, children }: { items: AreaItem[]; children: React.ReactNode }) {
  const [role, setRole] = useRole();
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => setHost(document.body), []);
  const its = role === 'admin' ? items.filter(i => i.href !== '/principal/results') : items;
  return (
    <AreaShell items={its} who={role === 'admin' ? ADMIN.name : 'Dr. Anita Rao'} where={(role === 'admin' ? 'School administrator' : 'Principal') + ' · Delhi Public School, Bengaluru East'}>
      <PrinCrumbs items={items} />{children}
      {host && createPortal(<div className="roleswitch" role="group" aria-label="Draft preview: view as">View as
        <button className={role === 'principal' ? 'on' : ''} onClick={() => setRole('principal')}>Principal</button>
        <button className={role === 'admin' ? 'on' : ''} onClick={() => setRole('admin')}>Administrator</button>
      </div>, host)}
    </AreaShell>
  );
}
