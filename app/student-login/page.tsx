import type { Metadata } from 'next';
import StudentLogin from '@/components/StudentLogin';
export const metadata: Metadata = { title: 'SVAI Test Log In' };
/* STUD-30 Student Test Log In. On test day this opens only inside Safe Exam Browser. */
export default function Page() { return <StudentLogin />; }
