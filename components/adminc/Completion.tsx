'use client';
/* Version C Completion screens (Parke 12-14): 12c Scores Released, 12d Certificates Released, 12e School Retest Offer, 12f School Kudos (season).
   Tests run over several days, by grade (9 and 10 = CBSE 417, 11 and 12 = CBSE 843). Top: quick list of every school. Bottom: the chosen
   school by test date and grade. Sample day: 14 Jan 2027, 3 PM India time. Nothing is saved or emailed. */
import { useState } from 'react';
import type { ReactNode } from 'react';

type G = { date: string; grade: string; tested: number; passed: number; rel: string; auto: string; mail: string; got: string; opened: string; certs: number; crel: string; copen: string; given: string };
type S = { id: string; name: string; who: string; g: G[] };
const g = (date: string, grade: string, tested: number, passed: number, p: Partial<G> = {}): G => ({ date, grade, tested, passed, rel: '', auto: '', mail: '', got: '', opened: '', certs: 0, crel: '', copen: '', given: '', ...p });
const done = (d: string, o = d) => ({ rel: d, mail: d, got: d, opened: o });
export const DATA: S[] = [
  { id: 'aps', name: 'Army Public School', who: 'Col. A. Singh (Retd.)', g: [
    g('11 Jan', '9', 38, 31, { ...done('12 Jan'), auto: '12 Jan', certs: 31, crel: '13 Jan', copen: '13 Jan', given: '31' }), g('11 Jan', '10', 41, 35, { ...done('12 Jan'), auto: '12 Jan', certs: 35, crel: '13 Jan', copen: '13 Jan', given: '35' }),
    g('11 Jan', '11', 36, 27, { ...done('12 Jan'), auto: '12 Jan', certs: 27, crel: '13 Jan', copen: '13 Jan', given: '27' }), g('11 Jan', '12', 35, 25, { ...done('12 Jan'), auto: '12 Jan', certs: 25, crel: '13 Jan', copen: '13 Jan', given: '25' })] },
  { id: 'kvh', name: 'Kendriya Vidyalaya', who: 'Mr. S. Iyer', g: [
    g('12 Jan', '9', 22, 19, { ...done('13 Jan', ''), auto: '13 Jan', certs: 19 }), g('12 Jan', '10', 21, 17, { ...done('13 Jan', ''), auto: '13 Jan', certs: 17 }),
    g('13 Jan', '11', 20, 15, { auto: '14 Jan, 4 PM' }), g('13 Jan', '12', 22, 18, { auto: '14 Jan, 4 PM' })] },
  { id: 'dps', name: 'Delhi Public School', who: 'Dr. Anita Rao', g: [
    g('14 Jan', '9', 48, 0, { auto: '15 Jan, 3 PM' }), g('14 Jan', '10', 47, 0, { auto: '15 Jan, 3 PM' }), g('15 Jan', '11', 0, 0, { auto: '16 Jan, 3 PM' }), g('15 Jan', '12', 0, 0, { auto: '16 Jan, 3 PM' })] },
  { id: 'nps', name: 'National Public School', who: 'Ms. R. Menon', g: [
    g('20 Jan', '9', 0, 0, { auto: '21 Jan' }), g('20 Jan', '10', 0, 0, { auto: '21 Jan' }), g('21 Jan', '11', 0, 0, { auto: '22 Jan' }), g('21 Jan', '12', 0, 0, { auto: '22 Jan' })] },
];
const dates = (s: S) => Array.from(new Set(s.g.map(x => x.date))).join(', ');
const n = (s: S, f: (x: G) => boolean) => s.g.filter(f).length;
const dash = <span className="nil">—</span>;
const ok = (d: string) => d ? <span className="okd">{d}</span> : dash;

function Pair({ title, top, bottom, sel }: { title: string; top: ReactNode; bottom: ReactNode; sel: string }) {
  return (<>
    <div className="box ovbox"><h4>{title}</h4><div className="listbox ovlist">{top}</div></div>
    <div className="box detbox"><h4>{sel}</h4><div className="listbox">{bottom}</div></div>
  </>);
}

export function ScoresReleased({ head, lead }: { head?: ReactNode; lead?: ReactNode }) {
  const [rows, setRows] = useState(DATA), [pick, setPick] = useState(1), [msg, setMsg] = useState('');
  const s = rows[pick];
  const release = (k: number) => { setRows(rows.map((x, i) => i !== pick ? x : { ...x, g: x.g.map((y, j) => j !== k ? y : { ...y, rel: '14 Jan', mail: '14 Jan', got: '14 Jan' }) })); setMsg(`Grade ${s.g[k].grade} scores released to ${s.name}. The principal has been emailed.`); };
  return (<>
    {head}{lead && <p className="welcome">{lead}</p>}
    <Pair title="All schools" sel={`${s.name}: by test date and grade`}
      top={<table className="tbl sm"><thead><tr><th>School</th><th>Test dates</th><th>Grades tested</th><th>Grades released</th><th>Next auto release</th><th>Principal opened</th></tr></thead>
        <tbody>{rows.map((x, i) => <tr key={x.id} className={'click' + (i === pick ? ' on' : '')} onClick={() => { setPick(i); setMsg(''); }}><td>{x.name}</td><td>{dates(x)}</td>
          <td>{n(x, y => y.tested > 0)} of 4</td><td>{n(x, y => !!y.rel)} of 4</td><td>{x.g.find(y => !y.rel)?.auto || dash}</td><td>{n(x, y => !!y.opened)} of 4</td></tr>)}</tbody></table>}
      bottom={<table className="tbl sm"><thead><tr><th>Test date</th><th>Grade</th><th>Tested</th><th>Released</th><th>Auto release</th><th>Email sent</th><th>Delivered</th><th>Principal opened</th></tr></thead>
        <tbody>{s.g.map((y, k) => <tr key={k}><td>{y.date}</td><td>{y.grade}</td><td>{y.tested || dash}</td>
          <td>{y.rel ? ok(y.rel) : y.tested ? <button className="mini2" onClick={() => release(k)}>Release now</button> : <span className="nil">not tested</span>}</td>
          <td>{y.auto}</td><td>{ok(y.mail)}</td><td>{ok(y.got)}</td><td>{y.opened ? ok(y.opened) : y.mail ? <span className="warnd">not yet</span> : dash}</td></tr>)}</tbody></table>} />
    <p className="amsg" role="status">{msg || 'Scores release by themselves 24 hours after each grade’s test, unless you release sooner or hold them in School Results.'}</p>
  </>);
}

export function CertsReleased({ head, lead }: { head?: ReactNode; lead?: ReactNode }) {
  const [rows, setRows] = useState(DATA), [pick, setPick] = useState(1), [msg, setMsg] = useState('');
  const s = rows[pick];
  const up = (k: number, p: Partial<G>, m: string) => { setRows(rows.map((x, i) => i !== pick ? x : { ...x, g: x.g.map((y, j) => j !== k ? y : { ...y, ...p }) })); setMsg(m); };
  const sum = (x: S, f: (y: G) => number) => x.g.reduce((a, y) => a + f(y), 0);
  return (<>
    {head}{lead && <p className="welcome">{lead}</p>}
    <Pair title="All schools" sel={`${s.name}: by grade`}
      top={<table className="tbl sm"><thead><tr><th>School</th><th>Tested</th><th>Passed</th><th>Certificates made</th><th>Grades released</th><th>Principal opened</th><th>Given out</th></tr></thead>
        <tbody>{rows.map((x, i) => <tr key={x.id} className={'click' + (i === pick ? ' on' : '')} onClick={() => { setPick(i); setMsg(''); }}><td>{x.name}</td><td>{sum(x, y => y.tested) || dash}</td><td>{sum(x, y => y.passed) || dash}</td>
          <td>{sum(x, y => y.certs) || dash}</td><td>{n(x, y => !!y.crel)} of 4</td><td>{n(x, y => !!y.copen)} of 4</td><td>{sum(x, y => +y.given || 0) || dash}</td></tr>)}</tbody></table>}
      bottom={<table className="tbl sm"><thead><tr><th>Test date</th><th>Grade</th><th>Passed</th><th>Certificates made</th><th>Released to principal</th><th>Principal opened</th><th>Given out</th></tr></thead>
        <tbody>{s.g.map((y, k) => <tr key={k}><td>{y.date}</td><td>{y.grade}</td><td>{y.passed || dash}</td>
          <td>{y.certs ? y.certs + ' of ' + y.passed : y.rel && y.passed ? <button className="mini2" onClick={() => up(k, { certs: y.passed }, `${y.passed} certificates made for grade ${y.grade}.`)}>Make certificates</button> : <span className="nil">after scores</span>}</td>
          <td>{y.crel ? ok(y.crel) : y.certs ? <button className="mini2" onClick={() => up(k, { crel: '14 Jan' }, `Grade ${y.grade} certificates released to ${s.who}. The principal has been emailed.`)}>Release</button> : dash}</td>
          <td>{y.copen ? ok(y.copen) : y.crel ? <span className="warnd">not yet</span> : dash}</td><td>{y.given || dash}</td></tr>)}</tbody></table>} />
    <p className="amsg" role="status">{msg || 'Certificates are made for every student who passed. The principal decides who receives one; "Given out" shows how many they chose.'}</p>
  </>);
}

type R = { id: string; name: string; who: string; absent: number; low: number; offer: string; date: string; conf: string; ready: boolean };
const RT: R[] = [
  { id: 'aps', name: 'Army Public School', who: 'Col. A. Singh (Retd.)', absent: 9, low: 32, offer: '13 Jan', date: '4 Feb, 10 AM', conf: '14 Jan', ready: true },
  { id: 'kvh', name: 'Kendriya Vidyalaya', who: 'Mr. S. Iyer', absent: 4, low: 7, offer: '14 Jan', date: '5 Feb, 10 AM', conf: '', ready: true },
  { id: 'dps', name: 'Delhi Public School', who: 'Dr. Anita Rao', absent: 6, low: 0, offer: '', date: '', conf: '', ready: false },
  { id: 'nps', name: 'National Public School', who: 'Ms. R. Menon', absent: 0, low: 0, offer: '', date: '', conf: '', ready: false },
];
export function RetestOffer({ head, lead }: { head?: ReactNode; lead?: ReactNode }) {
  const [rows, setRows] = useState(RT.map((r, i) => i === 1 ? { ...r, offer: '', date: '' } : r)), [msg, setMsg] = useState('');
  const up = (i: number, p: Partial<R>, m: string) => { setRows(rows.map((x, k) => k === i ? { ...x, ...p } : x)); setMsg(m); };
  return (<>
    {head}{lead && <p className="welcome">{lead}</p>}
    <div className="listbox rtlist"><table className="tbl sm rt">
      <thead><tr><th>School</th><th>Absent</th><th>Not passed</th><th>Step</th><th>Status</th><th></th></tr></thead>
      {rows.map((r, i) => <tbody key={r.id} className={r.ready && !r.offer ? 'due' : undefined}>
        <tr><td rowSpan={2}><b>{r.name}</b><small>{r.who}</small></td><td rowSpan={2}>{r.ready ? r.absent : dash}</td><td rowSpan={2}>{r.ready ? r.low : dash}</td>
          <td>1 Offer emailed to principal</td><td>{r.offer ? ok(r.offer) : r.ready ? <span className="warnd">due now</span> : <span className="nil">after results are released</span>}</td>
          <td>{r.ready && !r.offer && <span className="rtpick"><select className="pvsel" aria-label={'Retest date for ' + r.name} value={r.date} onChange={e => up(i, { date: e.target.value }, '')}><option value="">date</option>{['3 Feb, 10 AM', '4 Feb, 10 AM', '5 Feb, 10 AM', '6 Feb, 10 AM'].map(d => <option key={d}>{d}</option>)}</select>
            <button className="mini2" disabled={!r.date} onClick={() => up(i, { offer: '14 Jan' }, `Retest offer for ${r.date} emailed to ${r.who}.`)}>Email offer</button></span>}</td></tr>
        <tr><td>2 Retest date confirmed</td><td>{r.conf ? <>{ok(r.conf)} <span className="nil">for {r.date}</span></> : r.offer ? <span className="warnd">waiting for principal ({r.date})</span> : dash}</td>
          <td>{r.offer && !r.conf && <button className="mini2" onClick={() => up(i, { conf: '14 Jan' }, `${r.name} confirmed the retest on ${r.date}.`)}>Mark confirmed</button>}</td></tr>
      </tbody>)}
    </table></div>
    <p className="amsg" role="status">{msg || 'When a school’s results are released, its retest offer becomes due: it shows here as "due now", with a gold dot and a to-do on the Completion dashboard.'}</p>
  </>);
}

type K = { school: string; who: string; done: string; certs: number; sent: string };
const KS: K[] = [
  { school: 'Army Public School', who: 'Col. A. Singh (Retd.)', done: '13 Jan', certs: 118, sent: '' },
  { school: 'Kendriya Vidyalaya', who: 'Mr. S. Iyer', done: '', certs: 0, sent: '' },
  { school: 'Delhi Public School', who: 'Dr. Anita Rao', done: '', certs: 0, sent: '' },
  { school: 'National Public School', who: 'Ms. R. Menon', done: '', certs: 0, sent: '' },
];
type KSt = 'After completion' | 'Ready to send' | 'Sent';
const kst = (x: K): KSt => x.sent ? 'Sent' : x.done ? 'Ready to send' : 'After completion';
const kbody = (r: K) => `Dear ${r.who},\n\nThank you for a wonderful testing season at ${r.school}.${r.certs ? ` ${r.certs} of your students earned the Silicon Valley AI certificate.` : ''} Our work together does not stop here: we are with you all year, to help your teachers and students in any way we can. Write to us any time through Message SVAI.\n\nWith warm thanks,\nW. Parke Cole, Silicon Valley AI`;
export function SeasonKudos({ head, lead }: { head?: ReactNode; lead?: ReactNode }) {
  const [rows, setRows] = useState(KS), [pick, setPick] = useState(0), [q, setQ] = useState(''), [f, setF] = useState<'All' | KSt>('All'), [edit, setEdit] = useState(false);
  const r = rows[pick], STS: KSt[] = ['After completion', 'Ready to send', 'Sent'];
  const seen = rows.map((x, i) => ({ x, i })).filter(({ x }) => (f === 'All' || kst(x) === f) && (!q.trim() || x.school.toLowerCase().includes(q.trim().toLowerCase())));
  const pill = (s: KSt) => s === 'Sent' ? 'yes' : s === 'Ready to send' ? 'book' : '';
  return (<>
    {head}{lead && <p className="welcome">{lead}</p>}
    <div className="ahome">
      <div className="box">
        <div className="invbar">
          <input className="invfind" type="search" value={q} placeholder="Find a school" aria-label="Find a school" onChange={e => setQ(e.target.value)} />
          <div className="invchips" role="group" aria-label="Filter by status">{(['All', ...STS] as const).map(x => <button key={x} className={'invchip' + (f === x ? ' on' : '')} onClick={() => setF(x)}>{x} <b>{x === 'All' ? rows.length : rows.filter(y => kst(y) === x).length}</b></button>)}</div>
        </div>
        <div className="listbox invlist" style={{ height: 'auto', boxShadow: 'none', background: 'none' }}>
          <table className="tbl sm"><thead><tr><th>School</th><th>Scores and certificates</th><th>Status{f !== 'All' ? <b className="stn"> {seen.length}</b> : null}</th><th>Sent</th></tr></thead>
            <tbody>{seen.map(({ x, i }) => <tr key={x.school} className={'click' + (i === pick ? ' on' : '')} onClick={() => { setPick(i); setEdit(false); }}><td>{x.school}</td><td>{x.done || <span className="nil">not yet</span>}</td>
              <td><span className={'pill ' + pill(kst(x))}>{kst(x)}</span></td><td>{x.sent || '—'}</td></tr>)}</tbody></table>
        </div>
      </div>
      <div className="box tymail">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><h4 style={{ margin: 0 }}>Email to {r.who}</h4>{r.done && !r.sent && <button className="mini2 edtoggle" onClick={() => setEdit(!edit)}>{edit ? 'Done editing' : 'Edit this email'}</button>}</div>
        <div key={pick} className={'tybody' + (edit ? ' editing' : '')} contentEditable={edit} suppressContentEditableWarning>{kbody(r)}</div>
        <button className="btn gold small" disabled={!r.done || !!r.sent} onClick={() => { setRows(rows.map((x, i) => i === pick ? { ...x, sent: '14 Jan' } : x)); setEdit(false); }}>{r.sent ? 'Sent ' + r.sent : 'Send season thank-you'}</button>
        <p style={{ margin: '6px 0 0', fontSize: 12, color: '#8d93b5' }}>Changes here are for this one school. The standard wording is in Settings, Email templates.</p>
      </div>
    </div>
  </>);
}
