'use client';
/* T41 first session card: its button follows the 3 steps (draft sample), so the teacher can always get back
   to the room while it runs, and to the Session Report (T43) after it ends. */
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { useStep } from './TestSteps';

export default function FirstSession() {
  const s = useStep();
  const btn = s === 0 ? <Link className="btn green" href="/teacher/room">Step 1: Open room <Arrow /></Link>
    : s <= 2 ? <Link className="btn green" href="/teacher/room">Back to the room <Arrow /></Link>
    : s === 3 ? <Link className="btn gold" href="/teacher/report">Step 3: Sign off report <Arrow /></Link>
    : <span className="tdonecard">Signed off &#10003; <Link href="/teacher/report">View report</Link></span>;
  return (
    <div className="scard2">
      <div className="time">9:30 to 10:30</div>
      <p className="meta"><b>Computer Lab 1</b> &middot; 40 students &middot; Class 9 &middot; AI, CBSE 417{s === 2 && <> &middot; <b className="tlive">Test running</b></>}</p>
      {btn}
    </div>
  );
}
