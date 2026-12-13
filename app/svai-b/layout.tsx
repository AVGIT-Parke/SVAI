import AreaShell from '@/components/AreaShell';
import BCrumbs from '@/components/adminb/BCrumbs';
import { MASTER, SECTIONS } from '@/lib/adminNavB';
import '../svai/admin.css';
/* SVAI admin VERSION B (William 12-12): Master / Action / Completion / Maintenance. Version A stays at /svai. */
const ITEMS = [{ href: MASTER.href, label: MASTER.label }, ...SECTIONS.map(s => ({ href: s.href, label: s.label.replace(' dashboard', '') }))];
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AreaShell items={ITEMS} who="William Parke" where="SVAI admin · Version B"><BCrumbs />{children}</AreaShell>;
}
