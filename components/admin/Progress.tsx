'use client';
/* SVAI-12a School progress: each school's place in the principal's six steps (PRIN-21 to PRIN-26). Sample data. */
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import SidePanel from '@/components/admin/SidePanel';
import { SCHOOLS } from '@/lib/adminSample';
import type { HeadProps } from '@/components/adminc/CHead';
const STEPS = ['School numbers and test dates', 'Students', 'Teachers', 'Review and submit', 'SVAI payment', 'Computers checked in'];
const SHORT = ['1 Dates', '2 Students', '3 Teachers', '4 Submit', '5 Paid', '6 Computers'];
type St = 'ok' | 'now' | 'wait';
const P: Record<string, { s: St[]; last: string; note: string[]; stuck?: string }> = {
  kvh: { s: ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'], last: '10 Dec', note: ['2 sessions, 12 Jan', '85 students', '2 teachers registered', 'Submitted 6 Dec', 'Paid 10 Dec', '40 of 40 computers checked in'] },
  dps: { s: ['ok', 'ok', 'ok', 'ok', 'now', 'wait'], last: 'today', note: ['5 sessions, 14 and 15 Jan', '186 students, all checked', '3 of 4 teachers registered', 'Submitted 8 Dec', 'Invoice sent 8 Dec, not paid', 'Not started'] },
  nps: { s: ['ok', 'ok', 'now', 'wait', 'wait', 'wait'], last: 'yesterday', note: ['5 sessions, 20 and 21 Jan', '210 students', '1 of 3 teachers registered', '—', '—', '—'] },
  aps: { s: ['ok', 'ok', 'ok', 'ok', 'now', 'now'], last: '3 days ago', note: ['4 sessions, 11 Jan', '150 students', '2 teachers registered', 'Submitted 28 Nov', 'Invoice sent 28 Nov, NOT paid', '22 of 40 computers checked in'], stuck: 'Payment overdue, test in 30 days' },
  scm: { s: ['ok', 'now', 'wait', 'wait', 'wait', 'wait'], last: '6 days ago', note: ['2 sessions, dates not set', '0 of 64 students entered', '—', '—', '—', '—'], stuck: 'No activity for 6 days' },
};
export default function Progress({ head, lead }: HeadProps = {}) {
  const [open, setOpen] = useState<string | null>(null);
  const PP = usePathname() || '', B = PP.startsWith('/svai-b'), C = PP.startsWith('/svai-c'); /* links stay inside their own version */
  const s = SCHOOLS.find(x => x.id === open), p = open ? P[open] : null;
  const full = SCHOOLS.filter(x => P[x.id].s.every(v => v === 'ok')).length;
  return (
    <>
      <div className="ahead">
        <div>{head || <h2>School <em>progress</em></h2>}{lead ? <p className="welcome">{lead}</p> : <p className="welcome">Where each school is in the principal&rsquo;s six steps. Click a school to see the detail, open its principal view or send a message.</p>}</div>
        <div className="sgcount"><b>{full} of {SCHOOLS.length}</b><span>schools ready to test</span></div>
      </div>
      <div className="listbox" style={{ height: 'auto', maxHeight: 'calc(100vh - 300px)' }}>
        <table className="tbl sm ctr">
          <thead><tr><th>School</th>{SHORT.map(x => <th key={x}>{x}</th>)}<th>Last active</th></tr></thead>
          <tbody>{SCHOOLS.map(x => (
            <tr key={x.id} className={'click' + (open === x.id ? ' on' : '')} onClick={() => setOpen(x.id)}>
              <td>{x.name.split(',')[0]}{P[x.id].stuck && <small className="stuck">{P[x.id].stuck}</small>}</td>
              {P[x.id].s.map((v, i) => <td key={i}><span className={'stepbox k-' + v} title={STEPS[i] + ': ' + P[x.id].note[i]}>{v === 'ok' ? '✓' : v === 'now' ? '…' : ''}</span></td>)}
              <td style={{ color: P[x.id].stuck ? '#ffb98a' : 'var(--soft)' }}>{P[x.id].last}</td>
            </tr>))}</tbody>
        </table>
      </div>
      <div className="lgd"><span><span className="stepbox k-ok sm">✓</span> Done</span><span><span className="stepbox k-now sm">…</span> Working on it</span><span><span className="stepbox k-wait sm" /> Not reached yet</span><span style={{ color: '#ffb98a' }}>Orange line: needs a phone call</span></div>
      <SidePanel open={!!s}>
        {s && p && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{s.name.split(',')[0]}</h3>
          <p>{s.principal} &middot; {s.phone}</p>
          <ol className="steplist">{STEPS.map((t, i) => <li key={t} className={'k-' + p.s[i]}><b>{t}</b><span>{p.note[i]}</span></li>)}</ol>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
            <Link className="btn gold mini" href={(C ? '/svai-c/maintenance/principal-view' : B ? '/svai-b/action/progress/principal-view' : '/svai/principal-view') + '?school=' + s.id}>Open principal view</Link>
            <Link className="btn line mini" href={C ? '/svai-c/action/responding' : B ? '/svai-b/action/responding' : '/svai/schools/messages'}>Message principal</Link>
          </div>
        </>}
      </SidePanel>
    </>
  );
}
