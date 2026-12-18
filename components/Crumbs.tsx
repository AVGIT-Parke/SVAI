'use client';
/* Site-wide breadcrumb trail (William 26-12-11): one muted line, every earlier step is a link back up the tree.
   Rules (DESIGN.md): public pages start at Home; private areas start at that role's dashboard and never link
   out to public pages or log in; no trail on the splash, Home itself, log in, registration steps or test screens.
   Private areas: <Crumbs items={[{ label: 'Dashboard', href: '/principal' }, { label: 'Students' }]} /> */
import Link from 'next/link';

export type Crumb = { label: string; href?: string };

export default function Crumbs({ items, className }: { items: Crumb[]; className?: string }) {
  if (items.length < 2) return null;
  return (
    <div className={"crumbs" + (className ? " " + className : "")} role="navigation" aria-label="You are here">
      {items.map((c, i) => {
        const last = i === items.length - 1;
        return (
          <span key={i}>
            {last || !c.href ? <span aria-current={last ? 'page' : undefined}>{c.label}</span> : <Link href={c.href}>{c.label}</Link>}
            {!last && <i aria-hidden="true">&rsaquo;</i>}
          </span>
        );
      })}
    </div>
  );
}

/* Public area trails, by address. Pages not listed (/, /login, /forgot-password, /student-login) get none. SV-01 /register shows its current step (William 12-11). */
const NAMES: Record<string, string> = {
  '/how-it-works': 'How it works', '/for-schools': 'For schools', '/certificates': 'Certificates', '/testing': 'Testing',
  '/register-your-school': 'Register your school', '/about': 'About', '/contact': 'Contact', '/privacy': 'Privacy and Terms',
  '/student-vision-2027': 'Student Vision 2027',
};
const PEOPLE: Record<string, string> = { 'prajjwal-mazumder': 'Prajjwal Mazumder', 'parke-cole': 'W. Parke Cole', 'peter-stockman': 'Peter Stockman', company: 'Company registration' };
const VISION: Record<string, string> = { vision: 'A Vision', students: 'For Students', teachers: 'For Teachers', schools: 'For Schools' };

const REG = ['Step One: Your PIN', 'Step Two: Email and phone check', 'Step Three: Your log in', 'Registered'];

export function publicTrail(path: string, hash = '', regStep = 0): Crumb[] {
  const home = { label: 'Home', href: '/' };
  if (path === '/register') return [home, { label: 'Register your school', href: '/register-your-school' }, { label: REG[regStep] || REG[0] }];
  if (path === '/certificate-check') return [home, { label: 'Certificates', href: '/certificates' }, { label: 'Verify certificate number' }];
  if (path.startsWith('/about/')) return [home, { label: 'About', href: '/about' }, { label: PEOPLE[path.slice(7)] || 'Profile' }];
  if (path === '/student-vision-2027') return [home, { label: 'Student Vision 2027', href: '/student-vision-2027#vision' }, { label: VISION[hash] || 'A Vision' }];
  return NAMES[path] ? [home, { label: NAMES[path] }] : [];
}
