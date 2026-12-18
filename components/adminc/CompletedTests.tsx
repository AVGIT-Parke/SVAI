'use client';
/* SVAI-12a (Version C) Completed School Tests (Parke 12-14).
   Every finished session starts HELD. Click its status to open the side panel, look it over, mark it Reviewed,
   then ONE button releases scores and certificates together (principal emailed). A session releases by itself
   24 hours after the test unless it is On hold. Sample "now" is 14 Jan 2027, 3:00 PM India time. Nothing is saved or emailed. */
import SidePanel from '@/components/admin/SidePanel';
import { useMemo, useState } from 'react';
import { sampleKids, schoolName } from '@/lib/adminSample';

const NOW = new Date('2027-01-14T15:00:00+05:30').getTime();
const T: Record<string, string> = { '9:30': '09:30', '11:00': '11:00', '1:00': '13:00', '2:00': '14:00', '2:30': '14:30' };
const DAY: Record<string, string> = { '11 Jan': '2027-01-11', '12 Jan': '2027-01-12', '14 Jan': '2027-01-14' };
type St = 'HELD' | 'REVIEWED' | 'ON HOLD' | 'RELEASED';
type Sess = { key: string; school: string; date: string; slot: string; scores: number[]; absent: number; waiting: number; look: string[]; signed: boolean; autoAt: number; status: St; note: string; certs: number; relAt: string };
const fmt = (t: number) => { const d = new Date(t + 5.5 * 3600e3); const h = d.getUTCHours(), m = d.getUTCMinutes(); return `${d.getUTCDate()} Jan, ${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
const countdown = (t: number) => { const m = Math.round((t - NOW) / 60000); return m <= 0 ? '' : `${Math.floor(m / 60)} h ${m % 60} min`; };
const cls: Record<St, string> = { HELD: 'held', REVIEWED: 'chk', 'ON HOLD': 'hold', RELEASED: 'rel' };

function build(): Sess[] {
  const kids = sampleKids().filter(k => k.taken === 'Yes' || k.taken === 'Absent');
  const map = new Map<string, Sess>();
  for (const k of kids) {
    const key = k.school + k.date + k.slot;
    if (!map.has(key)) {
      const start = new Date(`${DAY[k.date]}T${T[k.slot]}:00+05:30`).getTime();
      map.set(key, { key, school: k.school, date: k.date, slot: k.slot, scores: [], absent: 0, waiting: 0, look: [], signed: true, autoAt: start + 25 * 3600e3, status: 'HELD', note: '', certs: 0, relAt: '' });
    }
    const s = map.get(key)!; if (k.taken === 'Absent') s.absent++; else s.scores.push(k.score!);
  }
  const out = Array.from(map.values()).sort((a, b) => b.autoAt - a.autoAt);
  out.forEach(s => {
    if (s.autoAt <= NOW) { s.status = 'RELEASED'; s.certs = s.scores.length; s.relAt = fmt(s.autoAt) + ' (by itself)'; }
    if (s.school === 'kvh' && s.slot === '11:00') { s.status = 'ON HOLD'; s.certs = 0; s.relAt = ''; s.note = 'Asked the teacher about student KVH-1062 before releasing.'; s.look = ['Student KVH-1062 left the test screen twice (the teacher noted it)', 'The room was offline for 4 minutes at 11:20; all answers arrived afterwards']; }
    if (s.school === 'dps' && s.slot === '11:00') { s.waiting = 3; s.signed = false; s.look = ['Computer 14 lost Wi-Fi: 3 students’ answers are saved on their computers and have not arrived yet']; }
  });
  return out;
}
const BINS = ['0–39', '40–49', '50–59', '60–69', '70–79', '80–89', '90–100'];
const bin = (x: number) => x < 40 ? 0 : x >= 90 ? 6 : Math.floor(x / 10) - 3;
const gold = { font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '12px 0 4px' } as const;

export default function CompletedTests() {
  const [rows, setRows] = useState(build);
  const [open, setOpen] = useState<string | null>(null), [ask, setAsk] = useState(false), [msg, setMsg] = useState('');
  const s = rows.find(r => r.key === open) || null;
  const upd = (k: string, p: Partial<Sess>) => setRows(rs => rs.map(r => r.key === k ? { ...r, ...p } : r));
  const released = rows.filter(r => r.status === 'RELEASED').length;
  const spread = useMemo(() => { const b = BINS.map(() => 0); s?.scores.forEach(x => b[bin(x)]++); return b; }, [s]);
  const max = Math.max(1, ...spread);
  const openRow = (k: string) => { setOpen(k); setAsk(false); setMsg(''); };
  const release = (force = false) => {
    if (!s) return;
    if (s.waiting > 0 && !force) { setAsk(true); return; }
    setAsk(false); upd(s.key, { status: 'RELEASED', certs: s.scores.length, relAt: fmt(NOW) });
    setMsg(`Scores and ${s.scores.length} certificates released to ${schoolName(s.school).split(',')[0]}. The principal has been emailed.`);
  };
  const lookText = (r: Sess) => r.look.length ? <span style={{ color: '#ffb98a' }}>{r.look.length === 1 ? '1 item' : r.look.length + ' items'}</span> : 'Nothing';
  const relIn = (r: Sess) => r.status === 'RELEASED' ? <span style={{ color: '#9fe0b2' }}>Released</span> : r.status === 'ON HOLD' ? 'Stopped (on hold)' : r.waiting ? <span style={{ color: '#ffb98a' }}>Waits for answers</span> : countdown(r.autoAt) ? countdown(r.autoAt) : 'Due now';
  return (
    <>
      <div className="ahead">
        <div><h2>Completed <em>School Tests</em><span className="dayflag">Sample day: 14 Jan, 3 PM</span></h2><p className="welcome">Every finished session starts HELD. Click its status to review it, then release scores and certificates together. If you do nothing, it releases by itself 24 hours after the test, unless you put it on hold.</p></div>
        <div className="sgcount"><b>{released} of {rows.length}</b><span>sessions released</span></div>
      </div>
      <div className="listbox" style={{ height: 'calc(100vh - 262px)' }}>
        <table className="tbl sm rel">
          <thead><tr><th>School</th><th>Date + slot</th><th>Tested</th><th>Absent</th><th>Teacher sign-off</th><th>Needs a look</th><th>Release in</th><th>Status</th></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={r.key} className={'click' + (open === r.key ? ' on' : '')} onClick={() => openRow(r.key)}>
              <td>{schoolName(r.school).split(',')[0]}</td><td>{r.date} · {r.slot}</td><td>{r.scores.length}</td><td>{r.absent}</td>
              <td>{r.signed ? '✓' : <span style={{ color: '#ffb98a' }}>not yet</span>}</td><td>{lookText(r)}</td><td>{relIn(r)}</td>
              <td><button className={'stbtn st ' + cls[r.status]} onClick={e => { e.stopPropagation(); openRow(r.key); }}>{r.status} &rsaquo;</button></td>
            </tr>))}</tbody>
        </table>
      </div>
      <p className="amsg" role="status">{msg}</p>
      <SidePanel open={!!s} wide>
        {s && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{schoolName(s.school).split(',')[0]}</h3>
          <p>{s.date} · {s.slot} &middot; {s.scores.length} tested, {s.absent} absent &middot; <span className={'st ' + cls[s.status]}>{s.status}</span></p>
          <h4 style={{ ...gold, margin: '12px 0 20px' }}>1. Scores (number of students)</h4>
          <div className="spread" role="img" aria-label={'Score spread: ' + BINS.map((b, i) => `${b}: ${spread[i]}`).join(', ')}>
            {spread.map((n, i) => <div key={i} style={{ height: (n / max) * 100 + '%' }} title={`${BINS[i]}%: ${n} students`}>{n > 0 && <span>{n}</span>}</div>)}
          </div>
          <div className="spreadx">{BINS.map(b => <span key={b}>{b}</span>)}</div>
          <p style={{ marginTop: 8 }}>Passed (50% or more): <b style={{ color: 'var(--ivory)' }}>{s.scores.filter(x => x >= 50).length} of {s.scores.length}</b> &middot; average {Math.round(s.scores.reduce((a, b) => a + b, 0) / Math.max(1, s.scores.length))}%</p>
          <h4 style={gold}>2. Needs a look</h4>
          {s.look.length ? <ul style={{ margin: '0 0 4px', paddingLeft: 18, color: 'var(--soft)', fontSize: 13.5 }}>{s.look.map(a => <li key={a}>{a}</li>)}</ul> : <p style={{ margin: 0 }}>Nothing unusual in the test room record.</p>}
          <h4 style={gold}>3. Teacher sign-off</h4>
          <p style={{ margin: 0 }}>{s.signed ? 'The teacher confirmed the session ran normally.' : 'The teacher has not signed off yet.'}</p>
          <h4 style={gold}>4. Release</h4>
          <p style={{ margin: '0 0 6px' }}>{s.status === 'RELEASED' ? <>Released {s.relAt}. Scores and {s.certs} certificates are with the principal.</> : s.status === 'ON HOLD' ? 'On hold: it will not release by itself.' : s.waiting ? 'Waits for the missing answers before it releases by itself.' : <>Releases by itself in <b style={{ color: '#ffb98a' }}>{countdown(s.autoAt) || 'a moment'}</b> ({fmt(s.autoAt)}).</>}</p>
          {s.status !== 'RELEASED' && <div className="acts">
            <button className={'btn mini ' + (s.status === 'REVIEWED' ? 'grey' : 'line')} disabled={s.status === 'REVIEWED'} onClick={() => upd(s.key, { status: 'REVIEWED' })}>{s.status === 'REVIEWED' ? 'Reviewed ✓' : 'Reviewed'}</button>
            <button className={'btn mini ' + (s.status === 'REVIEWED' ? 'gold' : 'grey')} disabled={s.status !== 'REVIEWED'} onClick={() => release()}>Release scores and certificates</button>
            {s.status !== 'ON HOLD' ? <button className="btn line mini" onClick={() => upd(s.key, { status: 'ON HOLD' })}>Hold</button> : null}
          </div>}
          {ask && <div className="pinshow" style={{ background: 'rgba(242,162,60,.12)', boxShadow: 'inset 0 0 0 1px rgba(242,162,60,.6)', fontSize: 14 }}>{s.waiting} students&rsquo; answers have not arrived. Release the others now? Those {s.waiting} will show as &ldquo;incomplete&rdquo; until their answers arrive.
            <div className="acts" style={{ margin: '8px 0 0' }}><button className="btn gold mini" onClick={() => release(true)}>Release anyway</button><button className="btn line mini" onClick={() => setAsk(false)}>Wait</button></div></div>}
          {(s.status === 'ON HOLD' || s.note) && s.status !== 'RELEASED' && <>
            <h4 style={gold}>Hold note</h4>
            <textarea value={s.note} onChange={e => upd(s.key, { note: e.target.value })} placeholder="Why is this session on hold?" />
          </>}
          <p style={{ fontSize: 12.5 }}>Certificates are made for every tested student when you release. The principal decides who receives one.</p>
        </>}
      </SidePanel>
    </>
  );
}
