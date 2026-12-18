/* Sample data for the SVAI admin area (SVAI-10 to SVAI-15). Draft only: nothing here is real.
   The money pages show today's stage (December). The Students, Results and Test day pages
   show a sample TEST-SEASON day, 14 January 2027, so William can see them working. */
export const RATE = 4250; // sample: about $50 per student, in rupees
export const SEASON_DAY = '14 January 2027';

export type School = { id: string; name: string; city: string; principal: string; phone: string; email: string; students: number; dates: string; sent: string; paid: string; amount: string; ref: string; late?: boolean };
export const SCHOOLS: School[] = [
  { id: 'dps', name: 'Delhi Public School, Bengaluru East', city: 'Bengaluru', principal: 'Dr. Anita Rao', phone: '+91 98450 00000', email: 'principal@dpsbe.edu.in', students: 186, dates: '14–15 Jan (5 slots)', sent: '8 Dec', paid: '', amount: '', ref: '' },
  { id: 'kvh', name: 'Kendriya Vidyalaya, Hebbal', city: 'Bengaluru', principal: 'Mr. S. Iyer', phone: '+91 98860 00000', email: 'kvhebbal@kvs.gov.in', students: 85, dates: '12 Jan (2 slots)', sent: '6 Dec', paid: '10 Dec', amount: '₹3,61,250', ref: 'EXP-20419' },
  { id: 'nps', name: 'National Public School, Indiranagar', city: 'Bengaluru', principal: 'Ms. R. Menon', phone: '+91 99000 00000', email: 'office@npsin.edu.in', students: 210, dates: '20 Jan (5 slots)', sent: '9 Dec', paid: '', amount: '', ref: '' },
  { id: 'scm', name: 'Sri Chaitanya School, Mysuru', city: 'Mysuru', principal: 'Mr. K. Reddy', phone: '+91 97400 00000', email: 'mysuru@srichaitanya.net', students: 64, dates: '', sent: '', paid: '', amount: '', ref: '' },
  { id: 'aps', name: 'Army Public School, Pune', city: 'Pune', principal: 'Col. A. Singh (Retd.)', phone: '+91 98220 00000', email: 'apspune@aps.edu.in', students: 150, dates: '11 Jan (4 slots)', sent: '28 Nov', paid: '', amount: '', ref: '', late: true },
];
export const TEACHER_OF: Record<string, { name: string; phone: string }> = {
  dps: { name: 'Mr. Ravi Kumar', phone: '+91 98451 00000' }, kvh: { name: 'Ms. Lata Shenoy', phone: '+91 98861 00000' },
  nps: { name: 'Mr. Arun Das', phone: '+91 99001 00000' }, scm: { name: 'Mrs. Usha Bhat', phone: '+91 97401 00000' },
  aps: { name: 'Maj. R. Kulkarni', phone: '+91 98221 00000' },
};

/* ---- students (SVAI-12) ---- */
export type Kid = { badge: string; name: string; school: string; grade: string; date: string; slot: string; version: number; taken: 'Yes' | 'No' | 'Absent' | 'Booked' | 'Not booked'; score: number | null; cert: '' | 'Made' | 'Printed'; sent: string };
const F = ['Aarav','Diya','Vihaan','Ananya','Arjun','Ishita','Kabir','Saanvi','Rohan','Meera','Aditya','Kavya','Reyansh','Anika','Vivaan','Pooja','Krishna','Riya','Sai','Nisha','Aryan','Tara','Dev','Lakshmi','Rahul','Sneha','Karthik','Divya','Nikhil','Aisha'];
const L = ['Sharma','Reddy','Iyer','Nair','Patel','Rao','Gupta','Menon','Singh','Kumar','Joshi','Pillai','Shetty','Das','Hegde','Verma','Bhat','Naidu','Kulkarni','Agarwal'];
const PLAN: Record<string, { n: number; slots: [string, string][]; state: 'done' | 'today' | 'later' | 'none' }> = {
  aps: { n: 150, slots: [['11 Jan', '9:30'], ['11 Jan', '11:00'], ['11 Jan', '1:00'], ['11 Jan', '2:30']], state: 'done' },
  kvh: { n: 85, slots: [['12 Jan', '9:30'], ['12 Jan', '11:00']], state: 'done' },
  dps: { n: 186, slots: [['14 Jan', '9:30'], ['14 Jan', '11:00'], ['14 Jan', '2:00'], ['15 Jan', '9:30'], ['15 Jan', '11:00']], state: 'today' },
  nps: { n: 210, slots: [['20 Jan', '9:30'], ['20 Jan', '11:00'], ['20 Jan', '1:00'], ['21 Jan', '9:30'], ['21 Jan', '11:00']], state: 'later' },
  scm: { n: 64, slots: [], state: 'none' },
};
const END: Record<string, string> = { '9:30': '10:31', '11:00': '12:01', '1:00': '2:02', '2:00': '3:01', '2:30': '3:31' };
let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
export function sampleKids(): Kid[] {
  seed = 7; const out: Kid[] = []; let b = 0;
  for (const s of SCHOOLS) {
    const p = PLAN[s.id];
    for (let i = 0; i < p.n; i++) {
      b++;
      const grade = String(9 + Math.floor(i / Math.ceil(p.n / 4)));
      const sl = p.slots.length ? p.slots[Math.floor(i / 40) % p.slots.length] : null;
      const doneSlot = p.state === 'done' || (p.state === 'today' && sl && sl[0] === '14 Jan' && sl[1] !== '2:00');
      const absent = doneSlot && rnd() < .04;
      const score = doneSlot && !absent ? Math.round(Math.min(100, Math.max(22, 68 + (rnd() + rnd() + rnd() - 1.5) * 34))) : null;
      out.push({
        badge: s.id.toUpperCase() + '-' + String(1001 + i), name: F[(b * 7) % F.length] + ' ' + L[(b * 11) % L.length], school: s.id, grade,
        date: sl ? sl[0] : '', slot: sl ? sl[1] : '', version: 1 + (b * 3) % 5,
        taken: !sl ? 'Not booked' : doneSlot ? (absent ? 'Absent' : 'Yes') : 'Booked', score,
        cert: score === null ? '' : s.id === 'aps' ? 'Printed' : s.id === 'kvh' ? 'Made' : '', sent: doneSlot && !absent ? sl![0] + ', ' + END[sl![1]] : '',
      });
    }
  }
  return out;
}
export const schoolName = (id: string) => SCHOOLS.find(s => s.id === id)?.name ?? id;
