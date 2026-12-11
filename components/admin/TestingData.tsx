'use client';
/* SVAI-11 Testing Data: 2 tests x 5 versions. Upload, Preview and Lock work on screen only (sample). */
import Link from 'next/link';
import { useState } from 'react';

type V = { q: number; key: boolean; locked: boolean; up: number };
const TESTS = [{ code: 'CBSE 417', grades: 'Classes 9 and 10' }, { code: 'CBSE 843', grades: 'Classes 11 and 12' }];
const QN = 120; // William 12-10 (SVAI-6): leaning to 120 questions, 30 seconds each, 1 hour. Not final.
const start = (): V[][] => TESTS.map((_, t) => [0, 1, 2, 3, 4].map(v => ({ q: t === 0 ? (v < 3 ? QN : 0) : (v < 1 ? QN : 0), key: t === 0 ? v < 2 : v < 1, locked: false, up: 0 })));

export default function TestingData() {
  const [g, setG] = useState(start);
  const [msg, setMsg] = useState<{ t: string; warn?: boolean }>({ t: '' });
  const [qn, setQn] = useState(QN), [mins, setMins] = useState(60), [pass, setPass] = useState(50);
  const allLocked = g.every(r => r.every(v => v.locked));
  const ready = g.every(r => r.every(v => v.q === qn && v.key));
  const set = (t: number, v: number, p: Partial<V>) => setG(old => old.map((r, i) => i !== t ? r : r.map((x, k) => k !== v ? x : { ...x, ...p })));
  const upload = (t: number, v: number) => {
    set(t, v, { up: 100 });
    setTimeout(() => {
      // sample: version 5 of 843 shows what a problem looks like the first time
      if (t === 1 && v === 4 && g[1][4].q === 0 && !msg.t.startsWith('Row')) { set(t, v, { up: 0, q: QN - 1, key: false }); setMsg({ t: 'Row 17: no correct answer given. Fix the file and upload again.', warn: true }); return; }
      set(t, v, { up: 0, q: qn, key: true }); setMsg({ t: `${qn} questions loaded for ${TESTS[t].code} Version ${v + 1}.` });
    }, 1300);
  };
  const lock = () => {
    if (!ready) { setMsg({ t: 'Every version needs ' + qn + ' questions and an answer key before the season can be locked.', warn: true }); return; }
    setG(old => old.map(r => r.map(x => ({ ...x, locked: true })))); setMsg({ t: 'All versions locked for the season.' });
  };
  return (
    <>
      <div className="ahead">
        <div><h2>Testing <em>data</em></h2><p className="welcome">Load the five versions of each test. Every student gets one version, with questions and choices shuffled.</p></div>
        <button className="btn line mini" onClick={() => setMsg({ t: 'Template downloaded: question, choice A, B, C, D, correct letter, topic. (Sample: no file in the draft.)' })}>Download template</button>
      </div>
      {TESTS.map((T, t) => (
        <div className="vrow" key={T.code}>
          <div className="vlab"><b>{T.code}</b><small>{T.grades}</small></div>
          <div className="vgrid">
            {g[t].map((v, k) => (
              <div key={k} className={'vbox' + (v.locked ? ' locked' : '')}>
                <h5>Version {k + 1}</h5>
                <div className="ln">Questions <b className={v.q === qn ? 'ok' : 'no'}>{v.q === qn ? v.q + ' ✓' : v.q || 'none'}</b></div>
                <div className="ln">Answer key <b className={v.key ? 'ok' : 'no'}>{v.key ? '✓' : '✗'}</b></div>
                <div className="ln">Status <b>{v.locked ? 'Locked' : 'Draft'}</b></div>
                {v.up > 0 ? <div className="upbar"><i ref={el => { if (el) requestAnimationFrame(() => { el.style.width = '100%'; }); }} /></div> :
                  <div className="acts">
                    <button className={'btn mini ' + (v.locked ? 'grey' : 'gold')} disabled={v.locked} onClick={() => upload(t, k)}>Upload</button>
                    <Link className={'btn mini line' + (v.q ? '' : ' grey')} href={v.q ? '/student-login' : '#'} onClick={e => { if (!v.q) e.preventDefault(); }}>Preview</Link>
                  </div>}
              </div>))}
          </div>
        </div>))}
      <div className="box" style={{ marginTop: 4 }}>
        <div className="setstrip">
          <h4 style={{ margin: 0 }}>Settings</h4>
          <span>Questions per test <input type="number" value={qn} disabled={allLocked} onChange={e => setQn(+e.target.value || 0)} /></span>
          <span>Time <input type="number" value={mins} disabled={allLocked} onChange={e => setMins(+e.target.value || 0)} /> min</span>
          <span>Pass mark <input type="number" value={pass} disabled={allLocked} onChange={e => setPass(+e.target.value || 0)} /> %</span>
          <span style={{ marginLeft: 'auto' }}><button className={'btn small ' + (allLocked ? 'grey' : 'gold')} disabled={allLocked} onClick={lock}>{allLocked ? 'Locked for season ✓' : 'Lock for season'}</button></span>
        </div>
        <p className={'amsg' + (msg.warn ? ' warn' : '')} role="status">{msg.t || 'Lock all ten versions before 10 January. After that, changes need an unlock with a reason (kept in the log).'}</p>
      </div>
      <p style={{ margin: '8px 0 0', fontSize: 12.5, color: '#8d93b5' }}>Answer keys stay on SVAI&rsquo;s server; school computers never receive them. Preview opens the student test page in sample mode.</p>
    </>
  );
}
