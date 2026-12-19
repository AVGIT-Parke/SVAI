import TeachShell from '@/components/teacher/TeachShell';
export default function Layout({ children }: { children: React.ReactNode }) {
  return <TeachShell>{children}</TeachShell>;
}
