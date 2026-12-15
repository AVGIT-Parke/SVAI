'use client';
/* SVAI-12d (Version C) Retests (Parke 12-14): answered INSIDE the site, not by email.
   1 SVAI offers one or two retest dates to a school once its results are released (principal emailed with a link).
   2 On PRIN-27 the principal sees a Retest box: every absent / not passed / incomplete student, all ticked; unticks anyone
     not retesting, picks a date, sends it to SVAI.  3 Here SVAI sees the answer; those students are booked automatically.
   If a principal emails instead, SVAI can open "Answer for the principal" and enter it for them. Sample day 14 Jan; nothing is saved or emailed. */
import SidePanel from '@/components/admin/SidePanel';
import { useMemo, useState } from 'react';
import { sampleKids, schoolName } from '@/lib/adminSample';

type Kid = { badge: string; name: string; grade: string; why: 'Absent' | 'Not passed' | 'Incomplete'; on: boolean };
type St = 'After release' | 'Ready to offer' | 'Offered' | 'Answered';
type Sch = { id: string; kids: Kid[]; st: St; dates: string[]; offered: string; reminded: string; date: string; by: string };
const DATES = ['28 Jan', '29 Jan', '3 Feb', '4 Feb', '5 Feb'];

function build(): Sch[] {
  const all = sampleKids();
  const ids = ['aps', 'kvh', 'dps'];
  return ids.map((id): Sch => {
    const kids: Kid[] = all.filter(k => k.school === id && (k.taken === 'Absent' || (k.score !== null && k.score < 50)))
      .map(k => ({ badge: k.badge, name: k.name, grade: k.grade, why: k.taken === 'Absent' ? 'Absent' : 'Not passed', on: true }));
    if (id === 'aps') { kids.forEach((k, i) => { if (i % 6 === 5) k.on = false; }); return { id, kids, st: 'Answered', dates: ['28 Jan', '29 Jan'], offered: '12 Jan', reminded: '', date: '29 Jan', by: 'principal, 13 Jan' }; }
    if (id === 'kvh') return { id, kids, st: 'Offered', dates: ['3 Feb'], offered: '13 Jan', reminded: '', date: '', by: '' };
    return { id, kids, st: 'After release', dates: [], offered: '', reminded: '', date: '', by: '' };
  }).concat([{ id: 'nps', kids: [], st: 'After release' as St, dates: [], offered: '', reminded: '', date: '', by: '' }]);
}

export default function RetestsC() {
  const [rows, setRows] = useState<Sch[]>(build);
  const [open, setOpen] = useState<string | null>(null), [msg, setMsg] = useState('');
  const [pick, setPick] = useState<Record<string, string[]>>({ kvh: ['3 Feb'] });
  const [draft, setDraft] = useState<{ kids: Kid[]; date: string } | null>(null);
  const s = rows.find(r => r.id === open) || null;
  const upd = (id: string, p: Partial<Sch>) => setRows(rs => rs.map(r => r.id === id ? { ...r, ...p } : r));
  const short = (id: string) => schoolName(id).split(',')[0];
  const yes = (r: Sch) => r.kids.filter(k => k.on).length;
  const total = useMemo(() => rows.reduce((a, r) => a + r.kids.length, 0), [rows]);
  // sample: Kendriya Vidyalaya results released for one session, so it can be offered; DPS after release
  const toggleDate = (id: string, d: string) => setPick(p => { const cur = p[id] || []; return { ...p, [id]: cur.includes(d) ? cur.filter(x => x !== d) : cur.length < 2 ? [...cur, d] : cur }; });
  const offer = (r: Sch) => { const d = pick[r.id] || []; upd(r.id, { st: 'Offered', dates: d, offered: '14 Jan' }); setMsg(`Retest offered to ${short(r.id)} on ${d.join(' or ')}. The principal has been emailed a link.`); };
  const openPanel = (r: Sch) => { setOpen(r.id); setMsg(''); setDraft({ kids: r.kids.map(k => ({ ...k })), date: r.date || r.dates[0] || '' }); };
  const save = () => { if (!s || !draft) return; upd(s.id, { kids: draft.kids, date: draft.date, st: 'Answered', by: 'SVAI for the principal, 14 Jan' }); setMsg(`Saved for ${short(s.id)}: ${draft.kids.filter(k => k.on).length} students retesting on ${draft.date}. They are booked, and the principal sees it on PRIN-27.`); setOpen(null); };
  const stCls: Record<St, string> = { 'After release': '', 'Ready to offer': 'book', Offered: 'book', Answered: 'yes' };
  return (
    <>
      <div className="ahead">
        <div><h2>Retests<span className="dayflag">Sample day: 14 Jan, 3 PM</span></h2><p className="welcome">Students who were absent, did not pass, or were incomplete get one retest. Offer each school one or two dates. The principal answers on their Results page (PRIN-27): who is retesting and on which date. Retests use a different test version.</p></div>
        <div className="sgcount"><b>{total}</b><span>students can retest</span></div>
      </div>
      <div className="listbox" style={{ height: 'auto' }}>
        <table className="tbl sm">
          <thead><tr><th>School</th><th>Can retest</th><th>Retest dates (pick 1 or 2)</th><th>Status</th><th>Principal&rsquo;s answer</th><th></th></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={r.id}>
              <td>{short(r.id)}</td>
              <td>{r.kids.length ? <>{r.kids.length} <span style={{ color: 'var(--soft)', fontSize: 12 }}>({r.kids.filter(k => k.why === 'Absent').length} absent)</span></> : '—'}</td>
              <td>{r.st === 'After release' ? <span style={{ color: 'var(--soft)' }}>{r.kids.length ? 'After its results are released' : 'Not tested yet'}</span>
                : r.st === 'Ready to offer' ? <span style={{ display: 'inline-flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}><span style={{ color: 'var(--gold2)', fontSize: 12.5 }}>Click 1 or 2 dates:</span>{DATES.map(d => <button key={d} className={'invchip' + ((pick[r.id] || []).includes(d) ? ' on' : '')} onClick={() => toggleDate(r.id, d)}>{d}</button>)}</span>
                : r.dates.join(' or ')}</td>
              <td>{r.st === 'After release' ? '—' : <span className={'pill ' + stCls[r.st]}>{r.st === 'Offered' ? `Offered ${r.offered}` : r.st}</span>}</td>
              <td>{r.st === 'Answered' ? <span style={{ color: '#9fe0b2' }}>{yes(r)} of {r.kids.length} retesting, {r.date}</span> : r.st === 'Offered' ? <span style={{ color: '#ffb98a' }}>No answer yet{r.reminded ? ` (reminded ${r.reminded})` : ''}</span> : '—'}</td>
              <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                {r.st === 'Ready to offer' && <button className="mini2" disabled={!(pick[r.id] || []).length} title={(pick[r.id] || []).length ? '' : 'Click a date first'} onClick={() => offer(r)}>Offer to principal</button>}
                {r.st === 'Offered' && <>{!r.reminded && <button className="mini2" onClick={() => { upd(r.id, { reminded: '14 Jan' }); setMsg(`Reminder emailed to the principal of ${short(r.id)}.`); }}>Send reminder</button>} <button className="mini2" onClick={() => openPanel(r)}>Answer for the principal</button></>}
                {r.st === 'Answered' && <button className="mini2" onClick={() => openPanel(r)}>See answer</button>}
              </td>
            </tr>))}</tbody>
        </table>
      </div>
      <p className="amsg" role="status">{msg}</p>
      <p style={{ margin: '4px 0 0', fontSize: 12.5, color: '#8d93b5' }}>Sample: to try an offer, <button className="mini2" onClick={() => { upd('dps', { st: 'Ready to offer' }); setMsg('Sample: Delhi Public School results released, so you can offer it retest dates now.'); }}>pretend Delhi Public School is released</button></p>
      <SidePanel open={!!s} wide>
        {s && draft && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{short(s.id)}: retest</h3>
          <p>{s.st === 'Answered' ? <>Answered by {s.by}. You can change it if the principal asks.</> : <>No answer from the principal yet. If they emailed you, enter their answer here. It is recorded as entered by SVAI for the principal.</>}</p>
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '10px 0 4px' }}>Date</h4>
          <div style={{ display: 'flex', gap: 6 }}>{s.dates.map(d => <button key={d} className={'invchip' + (draft.date === d ? ' on' : '')} onClick={() => setDraft({ ...draft, date: d })}>{d}</button>)}</div>
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '12px 0 4px' }}>Students retesting ({draft.kids.filter(k => k.on).length} of {draft.kids.length})</h4>
          <div style={{ display: 'flex', gap: 6, margin: '0 0 6px' }}><button className="mini2" onClick={() => setDraft({ ...draft, kids: draft.kids.map(k => ({ ...k, on: true })) })}>Tick all</button><button className="mini2" onClick={() => setDraft({ ...draft, kids: draft.kids.map(k => ({ ...k, on: false })) })}>Untick all</button></div>
          <div style={{ maxHeight: 'calc(100vh - 360px)', overflow: 'auto', border: '1px solid rgba(160,172,220,.2)', borderRadius: 6 }}>
            <table className="tbl sm"><tbody>{draft.kids.map((k, i) => (
              <tr key={k.badge}><td style={{ width: 28 }}><input type="checkbox" checked={k.on} onChange={() => setDraft({ ...draft, kids: draft.kids.map((x, j) => j === i ? { ...x, on: !x.on } : x) })} aria-label={'Retest ' + k.name} /></td>
                <td>{k.name}</td><td>Class {k.grade}</td><td style={{ color: k.why === 'Absent' ? '#ffb98a' : 'var(--soft)' }}>{k.why}</td></tr>))}</tbody></table>
          </div>
          <div className="acts"><button className="btn gold mini" disabled={!draft.date} onClick={save}>{s.st === 'Answered' ? 'Save changes' : 'Save the principal’s answer'}</button><button className="btn line mini" onClick={() => setOpen(null)}>Cancel</button></div>
        </>}
      </SidePanel>
    </>
  );
}
