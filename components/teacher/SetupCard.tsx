'use client';
/* T41 card (7F 12-18): check-in day job "Set up computers", with the live count. Goes green when every computer is numbered. */
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { STATION_LAB } from '@/lib/station';
import { useStation } from '@/lib/useStation';

export default function SetupCard() {
  const st = useStation(); const n = st.taken.length, all = n >= st.count;
  return (
    <div className={'stcardt ' + (all ? 'ok' : 'wait')}>
      <span><b>Computers, {STATION_LAB}</b><small>{all ? <>All {st.count} numbered &#10003;</> : <>{n} of {st.count} numbered &middot; check-in day job</>}</small></span>
      <Link className="btn line mini" href="/teacher/stations">{all ? 'View' : 'Set up computers'} <Arrow /></Link>
    </div>
  );
}
