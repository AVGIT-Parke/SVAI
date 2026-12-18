import type { Metadata } from 'next';
import ComputerReady from '@/components/student/ComputerReady';
export const metadata: Metadata = { title: 'SVAI Computer Ready' };
/* STUD-33 Computer Ready: full green screen with the computer's own number. Inside Safe Exam Browser. */
export default function Page() { return <ComputerReady />; }
