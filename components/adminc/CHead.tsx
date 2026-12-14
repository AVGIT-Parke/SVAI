/* Version C page title (Parke 12-13): title, then a smaller line after it, e.g. "School Invitation  Invite a principal". */
import type { ReactNode } from 'react';
export type HeadProps = { head?: ReactNode; lead?: ReactNode };
export default function CHead({ t, e, s }: { t: string; e: string; s: string }) {
  return <h2 className="chead">{t} <em>{e}</em><small>{s}</small></h2>;
}
