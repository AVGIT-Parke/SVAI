import { notFound } from 'next/navigation';
import ComingNext from '@/components/ComingNext';
const PAGES: Record<string, [string, string]> = {
  computers: ['Computers', 'PRIN-26 Computers checked in (Step 6): every test computer is listed here with a green tick once Safe Exam Browser is set up and a practice log in has worked. Due by 6 January.'],
  results: ['Results', 'PRIN-27 Results and Certificates: see results once SVAI releases them, and print certificates.'],
};
export function generateStaticParams() { return Object.keys(PAGES).map(section => ({ section })); }
export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params; const p = PAGES[section]; if (!p) notFound();
  return <ComingNext id={'prin-' + section} title={p[0]} text={p[1]} back="/principal" />;
}
