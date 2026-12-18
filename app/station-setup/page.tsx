import type { Metadata } from 'next';
import StationSetup from '@/components/student/StationSetup';
export const metadata: Metadata = { title: 'SVAI Set up this computer' };
/* TEACH-45b/45c Station Setup on the student computer (inside Safe Exam Browser), reached from STUD-33c. */
export default function Page() { return <StationSetup />; }
