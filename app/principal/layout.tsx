import AreaShell from '@/components/AreaShell';
import PrinCrumbs from '@/components/PrinCrumbs';
const ITEMS = [
  { href: '/principal', label: 'Dashboard' }, { href: '/principal/test-dates', label: 'Test dates' },
  { href: '/principal/students', label: 'Students' }, { href: '/principal/teachers', label: 'Teachers' },
  { href: '/principal/submit', label: 'Submit' },
  { href: '/principal/invoice', label: 'SVAI Payment' }, { href: '/principal/computers', label: 'Computers' }, { href: '/principal/results', label: 'Results' },
  { href: '/principal/message', label: 'Message SVAI' },
];
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AreaShell items={ITEMS} who="Dr. Anita Rao" where="Principal · Delhi Public School, Bengaluru East"><PrinCrumbs items={ITEMS} />{children}</AreaShell>;
}
