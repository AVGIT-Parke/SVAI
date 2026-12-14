'use client';
/* SVAI-14 Results and Certificates Release. Every session starts HELD; only SVAI releases, no sooner than 24 h after the test.
   Sample "now" is 14 Jan 2027, 3:00 PM (India time). Nothing is saved or emailed. */
import SidePanel from '@/components/admin/SidePanel';
import { useMemo, useState } from 'react';
import { sampleKids, schoolName } from '@/lib/adminSample';
import type { HeadProps } from '@/components/adminc/CHead';

const NOW = new Date('2027-01-14T15:00:00+05:30').getTime();
const T: Record<string, string> = { '9:30': '09:30', '11:00': '11:00', '1:00': '13:00', '2:00': '14:00', '2:30': '14:30' };
const DAY: Record<string, string> = { '11 Jan': '2027-01-11', '12 Jan': '2027-01-12', '14 Jan': '2027-01-14' };
type Sess = { key: string; school: string; date: string; slot: string; scores: number[]; absent: number; waiting: number; alerts: string[]; signed: boolean; readyAt: number; status: 'HELD' | 'CHECKED' | 'RELEASED'; note: string; certs: number };
const fmt = (t: number) => { const d = new Date(t + 5.5 * 3600e3); const h = d.getUTCHours(), m = d.getUTCMinutes(); return `${d.getUTCDate()} Jan, ${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
const left = (t: number) => { const m = Math.round((t - NOW) / 60000); return m <= 0 ? '' : `in ${Math.floor(m / 60)} h ${m % 60} min`; };

function build(): Sess[] {
  const kids = sampleKids().filter(k => k.taken === 'Yes' || k.taken === 'Absent');
  const map = new Map<string, Sess>();
  for (const k of kids) {
    const key = k.school + k.date + k.slot;
    if (!map.has(key)) {
      const start = new Date(`${DAY[k.date]}T${T[k.slot]}:00+05:30`).getTime();
      map.set(key, { key, school: k.school, date: k.date, slot: k.slot, scores: [], absent: 0, waiting: 0, alerts: [], signed: true, readyAt: start + 25 * 3600e3, status: 'HELD', note: '', certs: 0 });
    }
    const s = map.get(key)!; if (k.taken === 'Absent') s.absent++; else s.scores.push(k.score!);
  }
  const out = Array.from(map.values()).sort((a, b) => b.readyAt - a.readyAt);
  out.forEach(s => {
    if (s.school === 'aps' && (s.slot === '9:30' || s.slot === '11:00')) { s.status = 'RELEASED'; s.certs = s.scores.length; }
    else if (s.school === 'aps') s.status = 'CHECKED';
    if (s.school === 'kvh' && s.slot === '11:00') s.alerts = ['Student KVH-1062 left full screen twice (teacher noted it)', 'Room offline 4 min at 11:20; answers caught up'];
    if (s.school === 'dps' && s.slot === '11:00') { s.waiting = 3; s.signed = false; s.alerts = ['Computer 14 lost Wi-Fi; 3 students’ answers are still on their computers'] }
  });
  return out;
}
const BINS = ['0–39', '40–49', '50–59', '60–69', '70–79', '80–89', '90–100'];
const bin = (x: number) => x < 40 ? 0 : x >= 90 ? 6 : Math.floor(x / 10) - 3;

export default function Results({ head, lead, noCerts }: HeadProps & { noCerts?: boolean } = {}) {
  const [rows, setRows] = useState(build);
  const [open, setOpen] = useState<string | null>(null), [ask, setAsk] = useState(false), [msg, setMsg] = useState('');
  const s = rows.find(r => r.key === open) || null;
  const upd = (k: string, p: Partial<Sess>) => setRows(rows.map(r => r.key === k ? { ...r, ...p } : r));
  const total = rows.reduce((a, r) => a + r.scores.length, 0), made = rows.reduce((a, r) => a + r.certs, 0);
  const spread = useMemo(() => { const b = BINS.map(() => 0); s?.scores.forEach(x => b[bin(x)]++); return b; }, [s]);
  const max = Math.max(1, ...spread);
  const release = (force = false) => {
    if (!s) return;
    if (s.waiting > 0 && !force) { setAsk(true); return; }
    setAsk(false); upd(s.key, { status: 'RELEASED' }); setMsg(`Results released to ${schoolName(s.school)}. The principal has been emailed.`);
  };
  const makeCerts = () => { if (!s) return; let n = s.certs; const k = s.key; const t = setInterval(() => { n = Math.min(s.scores.length, n + 9); setRows(rs => rs.map(r => r.key === k ? { ...r, certs: n } : r)); if (n >= s.scores.length) clearInterval(t); }, 60); };
  return (
    <>
      <div className="ahead">
        <div>{head || <h2>Results and <em>certificates</em><span className="dayflag">Sample day: 14 Jan, 3 PM</span></h2>}{lead ? <p className="welcome">{lead}</p> : <p className="welcome">Every finished session starts HELD. Check it, then release it to the principal, no sooner than 24 hours after the test.</p>}</div>
        {noCerts ? <div className="sgcount"><b>{rows.filter(r => r.status === 'RELEASED').length} of {rows.length}</b><span>sessions released</span></div> : <div className="sgcount"><b>{made} of {total}</b><span>certificates made</span></div>}
      </div>
      <div className="listbox" style={{ height: 'calc(100vh - 250px)' }}>
        <table className="tbl sm rel">
          <thead><tr><th>School</th><th>Date + slot</th><th>Tested</th><th>Absent</th><th>Answers waiting</th><th>Alerts</th><th>Teacher sign-off</th><th>Ready to release</th><th>Status</th></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={r.key} className={'click' + (open === r.key ? ' on' : '')} onClick={() => { setOpen(r.key); setAsk(false); setMsg(''); }}>
              <td>{schoolName(r.school).split(',')[0]}</td><td>{r.date} · {r.slot}</td><td>{r.scores.length}</td><td>{r.absent}</td>
              <td style={{ color: r.waiting ? '#ffb98a' : undefined }}>{r.waiting}</td><td>{r.alerts.length || '—'}</td><td>{r.signed ? '✓' : 'not yet'}</td>
              <td>{left(r.readyAt) ? <span style={{ color: '#ffb98a' }}>{left(r.readyAt)}</span> : 'from ' + fmt(r.readyAt)}</td>
              <td><span className={'st ' + (r.status === 'HELD' ? 'held' : r.status === 'CHECKED' ? 'chk' : 'rel')}>{r.status}</span></td>
            </tr>))}</tbody>
        </table>
      </div>
      <p className="amsg" role="status">{msg}</p>
      <SidePanel open={!!s} wide>
        {s && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{schoolName(s.school).split(',')[0]}</h3>
          <p>{s.date} · {s.slot} &middot; {s.scores.length} tested, {s.absent} absent &middot; <span className={'st ' + (s.status === 'HELD' ? 'held' : s.status === 'CHECKED' ? 'chk' : 'rel')}>{s.status}</span></p>
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '14px 0 22px' }}>Score spread (number of students)</h4>
          <div className="spread" role="img" aria-label={'Score spread: ' + BINS.map((b, i) => `${b}: ${spread[i]}`).join(', ')}>
            {spread.map((n, i) => <div key={i} style={{ height: (n / max) * 100 + '%' }} title={`${BINS[i]}%: ${n} students`}>{n > 0 && <span>{n}</span>}</div>)}
          </div>
          <div className="spreadx">{BINS.map(b => <span key={b}>{b}</span>)}</div>
          <p style={{ marginTop: 10 }}>Passed (50% or more): <b style={{ color: 'var(--ivory)' }}>{s.scores.filter(x => x >= 50).length} of {s.scores.length}</b> &middot; average {Math.round(s.scores.reduce((a, b) => a + b, 0) / Math.max(1, s.scores.length))}%</p>
          <p>Alerts from the test room: {s.alerts.length ? '' : 'none'}</p>
          {s.alerts.length > 0 && <ul style={{ margin: '0 0 6px', paddingLeft: 18, color: 'var(--soft)', fontSize: 13.5 }}>{s.alerts.map(a => <li key={a}>{a}</li>)}</ul>}
          <p>Ready to release {left(s.readyAt) ? <b style={{ color: '#ffb98a' }}>{left(s.readyAt)}</b> : 'now'} ({fmt(s.readyAt)})</p>
          <div className="acts">
            <button className="btn line mini" disabled={s.status !== 'HELD'} style={s.status !== 'HELD' ? { opacity: .45 } : undefined} onClick={() => upd(s.key, { status: 'CHECKED' })}>Check OK</button>
            <button className={'btn mini ' + (s.status === 'CHECKED' && !left(s.readyAt) ? 'gold' : 'grey')} disabled={s.status !== 'CHECKED' || !!left(s.readyAt)} onClick={() => release()}>Release</button>
            {!noCerts && <button className={'btn mini ' + (s.status === 'RELEASED' && s.certs < s.scores.length ? 'gold' : 'grey')} disabled={s.status !== 'RELEASED' || s.certs >= s.scores.length} onClick={makeCerts}>Make certificates</button>}
          </div>
          {ask && <div className="pinshow" style={{ background: 'rgba(242,162,60,.12)', boxShadow: 'inset 0 0 0 1px rgba(242,162,60,.6)', fontSize: 14 }}>{s.waiting} students&rsquo; answers have not arrived. Release anyway?
            <div className="acts" style={{ margin: '8px 0 0' }}><button className="btn gold mini" onClick={() => release(true)}>Release anyway</button><button className="btn line mini" onClick={() => setAsk(false)}>Wait</button></div></div>}
          {!noCerts && <p>Certificates made: <b style={{ color: 'var(--ivory)' }}>{s.certs} of {s.scores.length}</b> (one PDF per tested student, with QR code)</p>}
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '12px 0 4px' }}>Hold note</h4>
          <textarea value={s.note} onChange={e => upd(s.key, { note: e.target.value })} placeholder="Why is this session still held? (optional)" />
          {!noCerts && <p style={{ fontSize: 12.5 }}>The principal decides which students receive a certificate.</p>}
        </>}
      </SidePanel>
    </>
  );
}
