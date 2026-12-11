import AreaShell from '@/components/AreaShell';
import AdminCrumbs from '@/components/admin/AdminCrumbs';
import './admin.css';
const ITEMS = [
  { href: '/svai', label: 'Dashboard' }, { href: '/svai/testing-data', label: 'Testing data' },
  { href: '/svai/students', label: 'Students' }, { href: '/svai/invites', label: 'Invites' },
  { href: '/svai/results', label: 'Results' }, { href: '/svai/test-day', label: 'Test day' },
];
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AreaShell items={ITEMS} who="William Parke" where="SVAI admin"><AdminCrumbs items={ITEMS} />{children}</AreaShell>;
}
