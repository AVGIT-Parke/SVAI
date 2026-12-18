import type { Metadata } from 'next';
import TestFinished from '@/components/student/TestFinished';
export const metadata: Metadata = { title: 'SVAI Test Finished' };
/* STUD-32 Test Finished. Inside Safe Exam Browser. */
export default function Page() { return <TestFinished />; }
