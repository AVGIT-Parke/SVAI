import { notFound } from 'next/navigation';
import ComingNext from '@/components/ComingNext';
const PAGES: Record<string, [string, string]> = {
  'testing-data': ['Testing data', 'SVAI-11 Testing Data: the five test versions and question sets for each course.'],
  students: ['Students', 'SVAI-12 School-Student List: every student entered, school by school.'],
  invites: ['Invites', 'SVAI-13 Invite Principal: send a school its registration PIN.'],
  results: ['Results', 'SVAI-14 Results and Certificates Release: check results and release them to schools.'],
  'test-day': ['Test day', 'SVAI-15 Test Day Monitor: every room, live, on test days.'],
};
export function generateStaticParams() { return Object.keys(PAGES).map(section => ({ section })); }
export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params; const p = PAGES[section]; if (!p) notFound();
  return <ComingNext id={'svai-' + section} title={p[0]} text={p[1]} back="/svai" />;
}
