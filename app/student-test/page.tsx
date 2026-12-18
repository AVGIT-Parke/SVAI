import type { Metadata } from 'next';
import StudentTest from '@/components/student/StudentTest';
export const metadata: Metadata = { title: 'SVAI Test' };
/* STUD-31 Student Test. On test day this opens only inside Safe Exam Browser. */
export default function Page() { return <StudentTest />; }
