import { notFound } from 'next/navigation';
import ComingNext from '@/components/ComingNext';
const PAGES: Record<string, [string, string]> = {
  results: ['Results', 'PRIN-27 Results and Certificates: see results once SVAI releases them, and print certificates.'],
};
export function generateStaticParams() { return Object.keys(PAGES).map(section => ({ section })); }
export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params; const p = PAGES[section]; if (!p) notFound();
  return <ComingNext id={'prin-' + section} title={p[0]} text={p[1]} back="/principal" />;
}
