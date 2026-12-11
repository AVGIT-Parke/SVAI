import { notFound } from 'next/navigation';
import ComingNext from '@/components/ComingNext';
const PAGES: Record<string, [string, string]> = {
  teachers: ['Teachers', 'PRIN-23 Teachers: name the teachers who run each test room.'],
  invoice: ['Pay SVAI', 'PRIN-25 Pay SVAI: the invoice in rupees, to print or save as PDF.'],
  computers: ['Computers', 'Computers checked in (Step 6): every test computer is listed here with a green tick once Safe Exam Browser is set up and a practice log in has worked. Due by 6 January.'],
  results: ['Results', 'PRIN-26 Results and Certificates: see results once SVAI releases them, and print certificates.'],
};
export function generateStaticParams() { return Object.keys(PAGES).map(section => ({ section })); }
export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params; const p = PAGES[section]; if (!p) notFound();
  return <ComingNext id={'prin-' + section} title={p[0]} text={p[1]} back="/principal" />;
}
