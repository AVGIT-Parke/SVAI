'use client';
/* PRIN-22 (was PRIN-21 until 12-11): the school's student list as a spreadsheet inside the site.
   Type in the cells, paste many rows straight from Excel, or upload the filled-in template.
   Problems show in red. Draft: sample data, saved only in this browser tab. */
import { useMemo, useRef, useState } from 'react';
import Arrow from './Arrow';
import { EXPECTED, SLOTS, sampleStudents, course, type Student } from '@/lib/schoolSample';

const COLS: { k: keyof Student; t: string; w: number }[] = [
  { k: 'badge', t: 'Badge no.', w: 92 }, { k: 'first', t: 'First name', w: 150 }, { k: 'last', t: 'Last name', w: 150 },
  { k: 'cls', t: 'Class', w: 62 }, { k: 'sec', t: 'Section', w: 70 },
];
const blank = (): Student => ({ badge: '', first: '', last: '', cls: '', sec: '', slot: '', share: false });
const TEMPLATE = 'Badge no.,First name,Last name,Class,Section\n1001,Aarav,Sharma,9,A\n';

export default function StudentGrid() {
  const [rows, setRows] = useState<Student[]>(sampleStudents);
  const [tab, setTab] = useState('all'), [q, setQ] = useState('');
  const [consent, setConsentRaw] = useState(false), [stamp, setStamp] = useState(''), [sent, setSent] = useState(false), [msg, setMsg] = useState('');
  const file = useRef<HTMLInputElement>(null);
  const setConsent = (v: boolean) => { setConsentRaw(v); setStamp(v ? new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : ''); };

  const filled = rows.filter(r => Object.values(r).some(v => v && v !== true) && (r.badge || r.first || r.last));
  const dupes = useMemo(() => { const c: Record<string, number> = {}; rows.forEach(r => { if (r.badge) c[r.badge] = (c[r.badge] || 0) + 1; }); return c; }, [rows]);
  const bad = (r: Student, k: keyof Student) => {
    const empty = !(r.badge || r.first || r.last || r.cls); if (empty) return false;
    if (k === 'badge') return !r.badge || dupes[r.badge] > 1;
    if (k === 'cls') return !['9', '10', '11', '12'].includes(r.cls);
    if (k === 'first' || k === 'last') return !r[k];
    return false;
  };
  const rowBad = (r: Student) => COLS.some(c => bad(r, c.k));
  const errors = rows.filter(rowBad).length;
  const counts = { '9': 0, '10': 0, '11': 0, '12': 0 } as Record<string, number>;
  filled.forEach(r => { if (counts[r.cls] !== undefined) counts[r.cls]++; });
  const noSlot = filled.filter(r => !r.slot).length;

  const set = (i: number, k: keyof Student, v: string | boolean) => setRows(rs => { const n = [...rs]; n[i] = { ...n[i], [k]: v }; return n; });
  /* Paste from Excel: tab-separated lines fill down and across from the cell you paste into */
  const paste = (i: number, ci: number, e: React.ClipboardEvent) => {
    const txt = e.clipboardData.getData('text'); if (!/[\t\n]/.test(txt.trim())) return;
    e.preventDefault();
    const lines = txt.replace(/\r/g, '').split('\n').filter(l => l.trim());
    setRows(rs => {
      const n = [...rs];
      lines.forEach((l, j) => {
        const cells = l.split('\t'); const at = i + j; while (n.length <= at) n.push(blank());
        const r = { ...n[at] }; cells.forEach((v, m) => { const c = COLS[ci + m]; if (c) (r as Record<string, unknown>)[c.k] = v.trim(); }); n[at] = r;
      });
      return n;
    });
    setMsg(lines.length + ' rows pasted.');
  };
  const upload = async (f: File) => {
    const lines = (await f.text()).replace(/\r/g, '').split('\n').filter(l => l.trim()).slice(1);
    const add = lines.map(l => { const c = l.split(/[,\t]/).map(x => x.trim()); return { ...blank(), badge: c[0] || '', first: c[1] || '', last: c[2] || '', cls: c[3] || '', sec: c[4] || '' }; });
    setRows(rs => [...rs.filter(r => r.badge || r.first || r.last), ...add]);
    setMsg(add.length + ' students added from ' + f.name + '. Rows that need fixing are shown in red.');
  };
  const template = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([TEMPLATE], { type: 'text/csv' }));
    a.download = 'SVAI student list template.csv'; a.click();
  };
  const send = () => {
    if (errors) return setMsg('Please fix the ' + errors + ' rows shown in red first.');
    if (!consent) return setMsg('Please tick the parent or guardian permission box first.');
    setSent(true); setMsg('');
  };

  const shown = rows.map((r, i) => ({ r, i })).filter(({ r }) => (tab === 'all' || r.cls === tab || (tab === 'fix' && rowBad(r)) || (tab === 'noslot' && (r.badge || r.first) && !r.slot)) && (!q || (r.first + ' ' + r.last + ' ' + r.badge).toLowerCase().includes(q.toLowerCase())));

  return (
    <div className="sgrid">
      <div className="sghead">
        <div>
          <h2>Your <em>students</em></h2>
          <p className="welcome">Type in the cells, paste rows straight from Excel, or upload your list. It saves as you go.</p>
          <div className="sgbtns">
            <button className="btn line mini" onClick={template}>Excel template</button>
            <button className="btn line mini" onClick={() => file.current?.click()}>Upload list</button>
            <input ref={file} type="file" accept=".csv,.txt" hidden onChange={e => e.target.files?.[0] && upload(e.target.files[0])} />
            <button className="btn line mini" onClick={() => { setRows(rs => [...rs, ...Array.from({ length: 10 }, blank)]); setTab('all'); }}>+ 10 rows</button>
          </div>
        </div>
        <div className="sgcount"><b>{filled.length}</b><span>of {EXPECTED} entered</span></div>
        <div className="sgcount"><b className={errors ? 'red' : ''}>{errors}</b><span>need fixing</span></div>
        <div className="sgcount"><b>{noSlot}</b><span>no test slot</span></div>
      </div>

      <div className="sgtools">
        <div className="tabs">
          {[['all', 'All ' + filled.length], ['9', 'Class 9 · ' + counts['9']], ['10', 'Class 10 · ' + counts['10']], ['11', 'Class 11 · ' + counts['11']], ['12', 'Class 12 · ' + counts['12']], ['fix', 'Need fixing · ' + errors], ['noslot', 'No slot · ' + noSlot]].map(([k, t]) => (
            <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{t}</button>
          ))}
        </div>
        <input className="find" placeholder="Find a name or badge" value={q} onChange={e => setQ(e.target.value)} />
      </div>

      <div className="sgwrap">
        <table className="sg">
          <thead><tr><th className="rn">#</th>{COLS.map(c => <th key={c.k} style={{ width: c.w }}>{c.t}</th>)}<th>Course</th><th>Test slot</th><th className="sharecol" title="Optional. Tick only if this student's parent or guardian agreed. Never needed to take the test.">Share certificate*</th><th></th></tr></thead>
          <tbody>
            {shown.map(({ r, i }) => (
              <tr key={i} className={rowBad(r) ? 'bad' : ''}>
                <td className="rn">{i + 1}</td>
                {COLS.map((c, ci) => (
                  <td key={c.k} className={bad(r, c.k) ? 'err' : ''}>
                    <input value={r[c.k] as string} disabled={sent} onChange={e => set(i, c.k, e.target.value)} onPaste={e => paste(i, ci, e)} aria-label={c.t + ' row ' + (i + 1)} />
                  </td>
                ))}
                <td className="auto">{course(r.cls)}</td>
                <td><select value={r.slot} onChange={e => set(i, 'slot', e.target.value)} aria-label={'Test slot row ' + (i + 1)}><option value="">Choose</option>{SLOTS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}</select></td>
                <td className="share">{(r.badge || r.first) ? <input type="checkbox" checked={r.share} disabled={sent} onChange={e => set(i, 'share', e.target.checked)} aria-label={'Share certificate, row ' + (i + 1)} /> : null}</td>
                <td className="x"><button title="Remove this row" aria-label={'Remove row ' + (i + 1)} disabled={sent} onClick={() => setRows(rs => rs.filter((_, j) => j !== i))}>×</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="sgfoot">
        <div className="consents">
          <label className="agree"><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} disabled={sent} /><span>The school holds verifiable permission from a parent or legal guardian for every student listed. <b className="req">Required</b></span></label>
          {consent && <small className="tickrec">Ticked by Dr. Anita Rao, Principal &middot; {stamp}. SVAI keeps a record of who ticked and when.</small>}
          <small className="sharenote">* Share certificate (optional, per student): share this student&rsquo;s certificate with US and international AI companies for HR and recruitment reference. Tick only with the parent&rsquo;s agreement. Never a condition of taking the test.</small>
        </div>
        <span className="fmsg" role="status">{msg}</span>
        {sent
          ? <span className="sentnote">Sent to SVAI. SVAI will email your payment link.</span>
          : <button className="btn gold" onClick={send}>Send full list to SVAI <Arrow /></button>}
      </div>
    </div>
  );
}
