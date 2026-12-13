import type { Metadata } from 'next';
import './globals.css';
import LineField from '@/components/LineField';

export const metadata: Metadata = {
  title: 'Silicon Valley AI',
  description: 'The AI certificate your students earn at school. CBSE Artificial Intelligence, Classes 9 to 12.',
  icons: { icon: '/img/badge.webp' },
};

/* Splash SV-000 plays once per visit, on the Home address only. Decide before the first paint so Home never flashes. */
const splashGate = `try{if(location.pathname==='/'&&!location.hash&&sessionStorage.getItem('svaiSplash')!=='1'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.body.classList.add('splashing')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: splashGate }} />
        <LineField />
        {children}
      </body>
    </html>
  );
}
