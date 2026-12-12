import AreaShell from '@/components/AreaShell';
import AdminCrumbs from '@/components/admin/AdminCrumbs';
import { AREAS } from '@/lib/adminNav';
import './admin.css';
const ITEMS = AREAS.map(a => ({ href: a.href, label: a.label }));
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AreaShell items={ITEMS} who="William Parke" where="SVAI admin"><AdminCrumbs />{children}</AreaShell>;
}
