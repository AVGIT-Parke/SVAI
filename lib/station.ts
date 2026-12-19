/* Station setup (SVAI-7F, William 12-18). Each student test computer becomes a numbered station, 1 to N per lab,
   N = the computer count the principal entered (PRIN-21). The TEACHER numbers each computer once, on check-in day:
   at the student computer, Safe Exam Browser opens the grey "not set up yet" screen (STUD-33c), the teacher types
   today's setup code from their "Set up computers" page (TEACH-45a) and taps the number on the machine's sticker
   (TEACH-45b/45c). The site then saves "Computer 12" on that machine (plus a hidden random tag only SVAI knows),
   so every later start shows the green STUD-33a screen with that number. Websites cannot read a computer's own
   hardware serial numbers, so this saved note is the computer's identity. No executable: one SVAI .seb settings file.
   Adding a computer = the count goes up by one (31). A broken one can be retired and its number freed.
   DRAFT: everything below is sample data kept in sessionStorage, so the teacher and student screens agree. */
export const SETUP_CODE = 'K7M4QX'; // the lab's setup code: works until every computer in the lab has its number (draft sample)
export const STATION_LAB = 'Computer Lab 2';
const KM = 'svaiStationMine', KL = 'svaiStationLab';
/* taken = numbered (permanent, belongs to the lab); on = numbered AND switched on with Safe Exam Browser right now.
   Being "on" is separate from being ready for a test: that is the blue tile in each session's Test Room (William 12-18). */
type LabState = { count: number; taken: number[]; on?: number[] };
const START: LabState = { count: 30, taken: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 19, 20, 21], on: [1, 2, 3, 4, 5, 7, 8, 9, 10, 13, 14, 15] };
const ev = () => dispatchEvent(new Event('svaistation'));
const read = <T,>(k: string, d: T): T => { try { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const write = (k: string, v: unknown) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch {} ev(); };

export const getLab = (): LabState => read(KL, START);
export const getMine = (): number | null => read<number | null>(KM, null);
/* this computer takes number n (frees its old one if it had one) */
export function takeNumber(n: number) {
  const l = getLab(), old = getMine();
  const taken = l.taken.filter(t => t !== old && t !== n).concat(n).sort((a, b) => a - b);
  const on = (l.on || []).filter(t => t !== old && t !== n).concat(n).sort((a, b) => a - b);
  write(KL, { ...l, taken, on }); write(KM, n);
}
export const addComputer = () => { const l = getLab(); write(KL, { ...l, count: l.count + 1 }); };
/* remove a computer from the lab: the highest number goes, so it must be free first (free it, then remove) */
export const canRemove = (l: LabState) => l.count > 1 && !l.taken.includes(l.count);
export const removeComputer = () => { const l = getLab(); if (canRemove(l)) write(KL, { ...l, count: l.count - 1 }); };
export function retire(n: number) { // number freed; the machine shows the grey screen again until set up
  const l = getLab(); write(KL, { ...l, taken: l.taken.filter(t => t !== n), on: (l.on || []).filter(t => t !== n) });
  if (getMine() === n) write(KM, null);
}
export const forgetMine = () => write(KM, null);
export const resetStations = () => { try { sessionStorage.removeItem(KM); sessionStorage.removeItem(KL); } catch {} ev(); };
export const codeOk = (c: string) => c.replace(/\s/g, '').toUpperCase() === SETUP_CODE;
