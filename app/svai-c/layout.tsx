import CShell from '@/components/adminc/CShell';
import CCrumbs from '@/components/adminc/CCrumbs';
import '../svai/admin.css';
/* SVAI admin VERSION C (William 12-13): main menu in the top bar, section screens in the sidebar. Version A (/svai) and B (/svai-b, 12-12) kept. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <CShell><CCrumbs />{children}</CShell>;
}
