'use client';
/* SVAI-15 Test Day Monitor. Read only: SVAI watches; the teacher runs the room.
   Sample rooms are made up. Real page refreshes every 30 seconds; this sample moves every 3 seconds so the motion can be seen. */
import SidePanel from '@/components/admin/SidePanel';
import { useEffect, useState } from 'react';
import { SCHOOLS, TEACHER_OF } from '@/lib/adminSample';

type Room = { id: string; school: string; room: string; exp: number; teacher: boolean; mon: boolean; ready: number; testing: number; offline: number; done: number; alerts: number; mins: number; kids: string[] };
const NAMES = ['Aarav', 'Diya', 'Vihaan', 'Ananya', 'Arjun', 'Ishita', 'Kabir', 'Saanvi', 'Rohan', 'Meera', 'Aditya', 'Kavya', 'Reyansh', 'Anika', 'Vivaan', 'Pooja', 'Krishna', 'Riya', 'Sai', 'Nisha', 'Aryan', 'Tara', 'Dev', 'Lakshmi', 'Rahul', 'Sneha', 'Karthik', 'Divya', 'Nikhil', 'Aisha'];
const START: Room[] = [
  { id: 'r1', exp: 40, teacher: true, mon: true, school: 'dps', room: 'Computer Lab 2', ready: 0, testing: 36, offline: 2, done: 1, alerts: 1, mins: 34, kids: NAMES.slice(0, 39) },
  { id: 'r2', exp: 36, teacher: true, mon: true, school: 'aps', room: 'Lab 1', ready: 0, testing: 30, offline: 0, done: 4, alerts: 0, mins: 21, kids: NAMES.slice(0, 34) },
  { id: 'r3', exp: 30, teacher: true, mon: false, school: 'aps', room: 'Lab 2', ready: 12, testing: 15, offline: 0, done: 0, alerts: 0, mins: 58, kids: NAMES.slice(3, 30) },
  { id: 'r4', exp: 35, teacher: true, mon: true, school: 'kvh', room: 'Lab A', ready: 0, testing: 25, offline: 0, done: 8, alerts: 0, mins: 12, kids: NAMES.slice(1, 34) },
  { id: 'r5', exp: 40, teacher: false, mon: true, school: 'nps', room: 'Computer Lab 3', ready: 38, testing: 0, offline: 0, done: 0, alerts: 0, mins: 60, kids: NAMES.slice(0, 38) },
  { id: 'r6', exp: 40, teacher: true, mon: true, school: 'dps', room: 'Computer Lab 1', ready: 0, testing: 0, offline: 0, done: 40, alerts: 0, mins: 0, kids: NAMES.slice(0, 40) },
];
const short = (id: string) => SCHOOLS.find(s => s.id === id)!.name.split(',')[0];
type Al = { t: string; text: string; room: string; fresh?: boolean };
const AL0: Al[] = [
  { t: '2:26', text: 'Badge DPS-1143 offline 3 min', room: 'r1' },
  { t: '2:19', text: 'Badge DPS-1150 left full screen (back in 2 sec)', room: 'r1' },
  { t: '2:05', text: 'Help hand raised, Lab 1 (answered by teacher)', room: 'r2' },
];
const MORE = ['Help hand raised', 'Left full screen (back in 3 sec)', 'Offline 2 min, answers caught up'];

export default function TestDay() {
  const [rooms, setRooms] = useState(START), [alerts, setAlerts] = useState(AL0), [open, setOpen] = useState<string | null>(null), [call, setCall] = useState(false), [clock, setClock] = useState(26);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let n = 0;
    const t = setInterval(() => {
      n++; setClock(c => c + 1);
      setRooms(rs => rs.map(r => {
        if (r.ready + r.testing + r.offline === 0) return r;
        let { ready, testing, offline, done, mins } = r;
        if (ready > 0) { const go = Math.min(ready, 6); ready -= go; testing += go; }
        else mins = Math.max(0, mins - 1);
        if (offline > 0 && n % 4 === 0) { offline--; testing++; }
        if (mins === 0) { done += testing + offline; testing = 0; offline = 0; } // the clock stops itself at 60 minutes
        else if (mins <= 8) { const f = Math.min(testing, 5); testing -= f; done += f; }
        else if (n % 3 === 0 && testing > 0) { testing--; done++; }
        return { ...r, ready, testing, offline, done, mins };
      }));
      if (n % 5 === 0) {
        const r = START[n % 3 === 0 ? 3 : 1];
        setAlerts(a => [{ t: `2:${String(26 + n).padStart(2, '0')}`, text: MORE[n % MORE.length] + ', ' + r.room, room: r.id, fresh: true }, ...a.map(x => ({ ...x, fresh: false }))].slice(0, 14));
        setRooms(rs => rs.map(x => x.id === r.id ? { ...x, alerts: x.alerts + 1 } : x));
      }
    }, 3000);
    return () => clearInterval(t);
  }, []);
  const r = rooms.find(x => x.id === open) || null;
  const running = rooms.filter(x => x.testing + x.offline > 0).length;
  const time = `${2 + Math.floor((clock) / 60)}:${String(clock % 60).padStart(2, '0')} PM`;
  return (
    <>
      <div className="ahead">
        <div><h2>Live test <em>monitor</em><span className="dayflag">Sample test day</span></h2><p className="welcome">Every open test room, live: is the teacher ready, is the room monitor on, how many students are online, who dropped out. Read only; SVAI phones the school if something goes wrong.</p></div>
        <div className="sgcount"><b>{running}</b><span>rooms testing &middot; {time}</span></div>
      </div>
      <div className="cols2" style={{ gridTemplateColumns: 'minmax(0,2.3fr) minmax(0,1fr)' }}>
        <div className="rooms">
          {rooms.map(x => {
            const finished = x.testing + x.offline + x.ready === 0;
            return (
              <button key={x.id} className={'room' + ((x.alerts || !x.mon) && !finished ? ' alert' : '') + (finished ? ' fin' : '')} onClick={() => { setOpen(x.id); setCall(false); }}>
                <h5>{short(x.school)}</h5>
                <div className="rm">{x.room} &middot; {TEACHER_OF[x.school].name.replace(/^(Mr|Ms|Mrs|Maj)\. /, '')}</div>
                <div className="nums">
                  <div><b>{x.ready}</b><small>Ready</small></div><div><b>{x.testing}</b><small>Testing</small></div>
                  <div className={x.offline ? "off" : undefined}><b>{x.offline}</b><small>Offline</small></div><div><b>{x.done}</b><small>Done</small></div>
                  <div className={x.alerts ? "al" : undefined}><b>{x.alerts}</b><small>Alerts</small></div>
                </div>
                <div className="flags"><span className={x.teacher ? 'y' : 'x'}>{x.teacher ? '✓' : '✗'} Teacher ready</span><span className={x.mon ? 'y' : 'x'}>{x.mon ? '✓' : '✗'} Monitor on</span><span>Online <b>{x.ready + x.testing + x.done}</b> of {x.exp}</span></div>
                <div className="clock">{finished ? 'Finished' : x.testing + x.offline === 0 ? 'Not started' : <>Clock: <b>{x.mins} min</b> left</>}</div>
              </button>);
          })}
        </div>
        <div className="box">
          <h4>Newest alerts</h4>
          <ul className="alerts">{alerts.map((a, i) => <li key={a.t + a.text + i} className={a.fresh ? 'new' : undefined}><time>{a.t}</time><b>{short(START.find(x => x.id === a.room)!.school)}</b> &middot; {a.text}</li>)}</ul>
        </div>
      </div>
      <SidePanel open={!!r} wide>
        {r && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{short(r.school)}</h3>
          <p>{r.room} &middot; teacher {TEACHER_OF[r.school].name}</p>
          <p>Ready {r.ready} &middot; Testing {r.testing} &middot; Offline {r.offline} &middot; Done {r.done} &middot; {r.mins ? r.mins + ' min left' : 'clock stopped'}</p>
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '12px 0 2px' }}>Students (first names only)</h4>
          <div className="kids">{r.kids.map((k, i) => { const off = i < r.offline, d = i >= r.kids.length - r.done; return <span key={i} className={off ? 'o' : d ? 'dn' : 't'}>{k}{off ? ' · offline' : d ? ' · done' : ''}</span>; })}</div>
          <button className="btn gold mini" onClick={() => setCall(true)}>Call school</button>
          {call && <div className="callbox slidein">Teacher: <b>{TEACHER_OF[r.school].name}</b> &middot; {TEACHER_OF[r.school].phone}<br />Principal: <b>{SCHOOLS.find(s => s.id === r.school)!.principal}</b> &middot; {SCHOOLS.find(s => s.id === r.school)!.phone}</div>}
          <p style={{ fontSize: 12.5, marginTop: 12 }}>SVAI can&rsquo;t stop or restart a test from here. The test clock stops itself at 60 minutes.</p>
        </>}
      </SidePanel>
    </>
  );
}
