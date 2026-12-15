'use client';
/* SVAI-13 Principal view: SVAI sees exactly the screens a principal sees (PRIN-20 to PRIN-28), to spot a problem or talk them through it.
   Draft: every school shows the sample principal's screens. Help mode is view only. */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SCHOOLS } from '@/lib/adminSample';
const PAGES = [['PRIN-20', 'Dashboard', ''], ['PRIN-21', 'Test dates', '/test-dates'], ['PRIN-22', 'Students', '/students'], ['PRIN-23', 'Teachers', '/teachers'], ['PRIN-24', 'Submit', '/submit'], ['PRIN-25', 'SVAI Payment', '/invoice'], ['PRIN-26', 'Computers', '/computers'], ['PRIN-27', 'Results', '/results'], ['PRIN-28', 'Message SVAI', '/message']];
export default function PrincipalView() {
  const [school, setSchool] = useState('dps'), [page, setPage] = useState(0);
  useEffect(() => { const q = new URLSearchParams(location.search || location.hash.split('?')[1] || '').get('school'); if (q && SCHOOLS.some(s => s.id === q)) setSchool(q); }, []);
  /* Offline single-file review: pictures of the principal screens stand in for the live pages. */
  const [pv, setPv] = useState<string[] | null>(null);
  useEffect(() => { const w = window as unknown as { __PV?: string[] }; if (w.__PV) setPv(w.__PV); }, []);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const fit = () => { const k = Math.min(el.clientWidth / 1366, el.clientHeight / 650); el.style.setProperty('--pvs', String(k)); el.style.setProperty('--pvx', (el.clientWidth - 1366 * k) / 2 + 'px'); };
    fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect();
  }, []);
  const s = SCHOOLS.find(x => x.id === school)!;
  const C = (usePathname() || '').startsWith('/svai-c');
  return (
    <>
      <div className="ahead" style={{ marginBottom: 8 }}>
        <div><h2>Principal <em>view</em></h2><p className="welcome">See exactly what a principal sees, page by page, to find a problem or talk them through it on the phone.</p></div>
        <select className="pvsel" value={school} onChange={e => setSchool(e.target.value)} aria-label="School">{SCHOOLS.map(x => <option key={x.id} value={x.id} data-p={x.principal}>{x.name.split(',')[0]}</option>)}</select>
      </div>
      <div className="atabs pvtabs">{PAGES.map(([c, l], i) => <button key={c} className={i === page ? 'on' : undefined} onClick={() => setPage(i)}><b>{c.slice(5)}</b>{l}</button>)}</div>
      <div className="pvbar">{C && <Link className="pvback" href="/svai-c/action/progress">&lsaquo; Back to School Progress</Link>}<span>Seeing <b>{s.principal}</b>&rsquo;s screen &middot; {s.name} &middot; {PAGES[page][0]}</span><span className="pvmode">Help mode: view only</span></div>
      <div className="pvframe" ref={box}>{pv ? <img src={pv[page]} alt={'Principal view: ' + PAGES[page][1]} style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : <iframe key={page} src={'/principal' + PAGES[page][2]} title={'Principal view: ' + PAGES[page][1]} tabIndex={-1} />}</div>
      {school !== 'dps' && <p style={{ margin: '4px 0 0', fontSize: 12, color: '#8d93b5' }}>Draft: every school shows the sample principal&rsquo;s screens until the database is built.</p>}
    </>
  );
}
