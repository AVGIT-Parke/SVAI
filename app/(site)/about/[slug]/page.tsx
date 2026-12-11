import Link from 'next/link';
import { notFound } from 'next/navigation';
import Panel from '@/components/Panel';

/* SV-08b/c/d Board member profiles (CV pages), opened from "Read full profile" on SV-08a About.
   Placeholders (12-10): William is gathering each person's CV. Each person approves their own page. */
const PEOPLE: Record<string, { ini: string; name: string; role: string; page: string }> = {
  'prajjwal-mazumder': { ini: 'PM', name: 'Prajjwal Mazumder', role: 'Board Member', page: 'SV-08b' },
  'parke-cole': { ini: 'WC', name: 'W. Parke Cole', role: 'Founder and Chair of the Board', page: 'SV-08c' },
  'peter-stockman': { ini: 'PS', name: 'Peter Stockman', role: 'Board Member', page: 'SV-08d' },
};
const PARTS = ['Background', 'Experience', 'Education', 'Role at Silicon Valley AI'];

export function generateStaticParams() { return Object.keys(PEOPLE).map((slug) => ({ slug })); }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PEOPLE[slug];
  if (!p) notFound();
  return (
    <Panel id="profile">
      <article className="cvpage">
        <Link className="cvback" href="/about">&larr; Back to About</Link>
        <div className="cvhead">
          <div className="ini">{p.ini}</div>
          <div><h2>{p.name}</h2><p className="role">{p.role}</p></div>
        </div>
        <div className="cvparts">{PARTS.map((t) => (
          <section key={t}><h3>{t}</h3><p className="cvsoon">To come.</p></section>
        ))}</div>
      </article>
    </Panel>
  );
}
