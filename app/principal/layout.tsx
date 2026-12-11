import AreaShell from '@/components/AreaShell';
const ITEMS = [
  { href: '/principal', label: 'Dashboard' }, { href: '/principal/students', label: 'Students' },
  { href: '/principal/test-dates', label: 'Test dates' }, { href: '/principal/teachers', label: 'Teachers' },
  { href: '/principal/submit', label: 'Submit' },
  { href: '/principal/invoice', label: 'Invoice' }, { href: '/principal/results', label: 'Results' },
  { href: '/principal/message', label: 'Message SVAI' },
];
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AreaShell items={ITEMS} who="Dr. Anita Rao" where="Principal · Delhi Public School, Bengaluru East">{children}</AreaShell>;
}
