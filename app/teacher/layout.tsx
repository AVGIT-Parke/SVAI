import AreaShell from '@/components/AreaShell';
import TeachCrumbs from '@/components/TeachCrumbs';
const ITEMS = [{ href: '/teacher', label: 'Today' }, { href: '/teacher/message', label: 'Message SVAI' }];
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AreaShell items={ITEMS} who="Mr. Ravi Kumar" where="Teacher · Delhi Public School, Bengaluru East"><TeachCrumbs />{children}</AreaShell>;
}
