/* Sample data for the principal area (draft). Nothing here is real. */
export const EXPECTED = 186; // = total students from Step 1 (PRIN-21)
export const SLOTS = [
  { id: 'A', label: '14 Jan · 9:00 · Lab 1', room: 'Computer Lab 1', time: '9:00 to 10:00', day: '14 January 2027', seats: 40 },
  { id: 'B', label: '14 Jan · 11:00 · Lab 1', room: 'Computer Lab 1', time: '11:00 to 12:00', day: '14 January 2027', seats: 40 },
  { id: 'C', label: '14 Jan · 1:00 · Lab 2', room: 'Computer Lab 2', time: '1:00 to 2:00', day: '14 January 2027', seats: 40 },
  { id: 'D', label: '15 Jan · 9:00 · Lab 1', room: 'Computer Lab 1', time: '9:00 to 10:00', day: '15 January 2027', seats: 40 },
  { id: 'E', label: '15 Jan · 11:00 · Lab 1', room: 'Computer Lab 1', time: '11:00 to 12:00', day: '15 January 2027', seats: 40 },
];
export type Student = { badge: string; first: string; last: string; cls: string; sec: string; slot: string; share: boolean };
const F = ['Aarav','Diya','Vihaan','Ananya','Arjun','Ishita','Kabir','Saanvi','Rohan','Meera','Aditya','Kavya','Reyansh','Anika','Vivaan','Pooja','Krishna','Riya','Sai','Nisha','Aryan','Tara','Dev','Lakshmi','Rahul','Sneha','Karthik','Divya','Nikhil','Aisha'];
const L = ['Sharma','Reddy','Iyer','Nair','Patel','Rao','Gupta','Menon','Singh','Kumar','Joshi','Pillai','Shetty','Das','Hegde','Verma','Bhat','Naidu','Kulkarni','Agarwal'];
export function sampleStudents(): Student[] {
  const out: Student[] = [];
  for (let i = 0; i < 186; i++) {
    const cls = i < 60 ? '9' : i < 120 ? '10' : i < 160 ? '11' : '12';
    out.push({ badge: String(1001 + i), first: F[(i * 7) % F.length], last: L[(i * 11) % L.length], cls, sec: 'ABCD'[i % 4], slot: i < 172 ? 'ABCDE'[Math.floor(i / 40) % 5] : '', share: i % 3 === 0 });
  }
  out[37].first = ''; // a row that needs fixing
  out[90].badge = '1042'; // duplicate badge
  return out;
}
export const course = (cls: string) => (cls === '9' || cls === '10' ? 'CBSE 417' : cls === '11' || cls === '12' ? 'CBSE 843' : '');
export const TEACHERS = [
  { name: 'Mr. Ravi Kumar', email: 'ravi.kumar@dpsbe.edu.in', status: 'Registered' },
  { name: 'Ms. Priya Nair', email: 'priya.nair@dpsbe.edu.in', status: 'Registered' },
  { name: 'Mrs. Kavitha Rao', email: 'kavitha.rao@dpsbe.edu.in', status: 'Registered' },
  { name: 'Mr. Suresh Menon', email: 'suresh.menon@dpsbe.edu.in', status: 'Invited, not registered yet' },
];
/* School's marks (set on Step 1, PRIN-21). Bands from lowest to highest; below the first = Not passed. */
export type Band = { name: string; min: number };
export const MARK_SYSTEMS: Record<string, { t: string; bands: Band[] }> = {
  pf: { t: 'Pass / Not passed only', bands: [{ name: 'Pass', min: 60 }] },
  pge: { t: 'Pass, Good, Excellent', bands: [{ name: 'Pass', min: 60 }, { name: 'Good', min: 75 }, { name: 'Excellent', min: 90 }] },
  own: { t: 'Our own bands (up to 4)', bands: [{ name: 'Pass', min: 50 }, { name: 'Merit', min: 65 }, { name: 'Distinction', min: 80 }, { name: 'Excellent', min: 92 }] },
};
export const MARKS = { system: 'pge', bands: MARK_SYSTEMS.pge.bands, show: 'band' as 'band' | 'pf' }; // sample school choice
