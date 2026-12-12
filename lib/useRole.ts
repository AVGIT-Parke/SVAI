'use client';
/* Principal area has two logins per school (William 12-12): the Principal (registers the school, only one who
   submits, and the only one who sees results and certificates) and one school Administrator (does the setup work).
   Draft: no real log in yet, so a small "View as" switch (bottom right) picks the role; it is remembered in this browser. */
import { useEffect, useState } from 'react';
export type Role = 'principal' | 'admin';
export const ADMIN = { name: 'Mr. Rajesh Kumar', email: 'rajesh.kumar@dpsbe.edu.in' };
export function useRole(): [Role, (r: Role) => void] {
  const [role, setR] = useState<Role>('principal');
  useEffect(() => {
    const read = () => { try { setR(localStorage.getItem('svaiRole') === 'admin' ? 'admin' : 'principal'); } catch (e) {} };
    read(); addEventListener('svai-role', read); return () => removeEventListener('svai-role', read);
  }, []);
  const set = (r: Role) => { try { localStorage.setItem('svaiRole', r); } catch (e) {} dispatchEvent(new Event('svai-role')); };
  return [role, set];
}
