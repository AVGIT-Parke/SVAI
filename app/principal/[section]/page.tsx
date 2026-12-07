import { notFound } from 'next/navigation';
import ComingNext from '@/components/ComingNext';
const PAGES: Record<string, [string, string]> = {
  students: ['Students', 'PRIN-21 Enter Student Data: add students by class and badge number, and confirm parent consent.'],
  'test-dates': ['Test dates', 'PRIN-22 Test Date Setting: pick test days and time slots for each room.'],
  teachers: ['Teachers', 'PRIN-23 Teachers: name the teachers who run each test room.'],
  invoice: ['Invoice', 'PRIN-24 Invoice: the invoice in rupees, to print or save as PDF.'],
  results: ['Results', 'PRIN-25 Results and Certificates: see results once SVAI releases them, and print certificates.'],
};
export function generateStaticParams() { return Object.keys(PAGES).map(section => ({ section })); }
export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params; const p = PAGES[section]; if (!p) notFound();
  return <ComingNext id={'prin-' + section} title={p[0]} text={p[1]} back="/principal" />;
}
