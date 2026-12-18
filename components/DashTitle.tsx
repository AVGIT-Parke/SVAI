'use client';
/* PRIN-20 title follows who is logged in: "Principal dashboard" or "Administrator dashboard" (William 12-12). */
import { useRole } from '@/lib/useRole';
export default function DashTitle() { const [role] = useRole(); return <h2>{role === 'admin' ? 'Administrator' : 'Principal'} <em>dashboard</em></h2>; }
