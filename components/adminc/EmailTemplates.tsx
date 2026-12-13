'use client';
/* SVAI-13i (Version C) Email templates: what every email the site sends looks like, with a sample school filled in (gold = filled in automatically). Draft wording. */
import { useState } from 'react';
import { SCHOOLS } from '@/lib/adminSample';
type T = { k: string; when: string; subj: string; body: string[]; btn?: string; auto?: boolean };
const TPL: T[] = [
  { k: 'Invitation', when: 'You click Send invite (Stage 1)', subj: 'Your invitation to the Silicon Valley AI test', body: ['Dear {principal},', '{school} is invited to the Silicon Valley AI certificate test for Classes 9 to 12, held at your school in January.', 'Your registration PIN is {pin}. It works once, only with this email address, for 14 days.'], btn: 'Register your school' },
  { k: 'Email code', auto: true, when: 'Principal registers (SV-01b)', subj: 'Your Silicon Valley AI code: {code}', body: ['Your code is {code}. Type it on the registration page to confirm this email address.', 'If you did not ask for this, you can ignore this email.'] },
  { k: 'Welcome (approved)', when: 'You click Approve (Stage 2)', subj: '{school} is approved', body: ['Dear {principal},', 'Your school is approved. Log in to start Step 1: School numbers and test dates.', 'Your username is this email address.'], btn: 'Open your dashboard' },
  { k: 'Missing details', when: 'You click Ask for missing details', subj: 'One more detail for your registration', body: ['Dear {principal},', 'We could not confirm your CBSE affiliation number. Please reply with a photo of your affiliation letter.'] },
  { k: 'Invoice', when: 'You click Send invoice (Stage 4)', subj: 'SVAI invoice for {students} students: {amount}', body: ['Dear {principal},', 'Your invoice for {students} students at {rate} each is {amount}. Please pay by 5 January.', 'Invoice from RAD Technology LLC, doing business as Silicon Valley AI.'], btn: 'Pay now' },
  { k: 'Payment reminder', auto: true, when: '10 days before 5 Jan, if not paid', subj: 'Reminder: SVAI payment due 5 Jan', body: ['Dear {principal},', 'A gentle reminder that {amount} is due by 5 January. If you have already paid, thank you, and please ignore this.'], btn: 'Pay now' },
  { k: 'Payment received', auto: true, when: 'You click Mark paid', subj: 'Payment received, thank you', body: ['Dear {principal},', 'We have received {amount}. Your receipt number is {ref}. Your test dates are confirmed.'] },
  { k: 'Teacher sign-up', auto: true, when: 'Principal adds a teacher (PRIN-23)', subj: 'Your teacher sign-up code for {school}', body: ['{principal} has added you as a test teacher at {school}.', 'Your sign-up code is {code}. It lasts 7 days.'], btn: 'Sign up' },
  { k: 'Thank you (ready)', when: 'You click Send thank-you (Action, Stage 5)', subj: 'Thank you for getting {school} ready', body: ['Dear {principal},', 'Thank you for getting {school} ready for the Silicon Valley AI test, and for trusting us with the work. Your school is fully set up.', 'We will be with you on test day, and you can reach us any time through Message SVAI.'] },
  { k: 'Results released', auto: true, when: 'You click Release', subj: 'Results for {school} are ready', body: ['Dear {principal},', 'Your results are ready. Choose who receives a certificate on your Results page.'], btn: 'See results' },
  { k: 'Retest offer', when: 'You offer a retest date', subj: 'Retest date for {school}', body: ['Dear {principal},', 'Students who were absent or did not pass can retest on {date}. Book them on your Test dates page.'], btn: 'Book retests' },
  { k: 'Season thank you', when: 'You click Send season thank-you (Completion)', subj: 'Thank you for a wonderful season, {school}', body: ['Dear {principal},', 'Thank you for a wonderful testing season at {school}.', 'Our work together does not stop here: we are with you all year, to help your teachers and students in any way we can.'], btn: 'Message SVAI' },
  { k: 'Reply to a message', when: 'You reply in Responding', subj: 'Re: {subject}', body: ['Dear {principal},', '(Your reply text goes here.)', 'You can also see this on your Message SVAI page.'] },
];
export default function EmailTemplates() {
  const [i, setI] = useState(0), [sid, setSid] = useState('dps');
  const s = SCHOOLS.find(x => x.id === sid)!, t = TPL[i];
  const V: Record<string, string> = { principal: s.principal, school: s.name.split(',')[0], pin: '482913', code: '7K4Q2P', students: String(s.students), rate: '₹4,250', amount: '₹' + (s.students * 4250).toLocaleString('en-IN'), ref: 'EXP-20419', date: '3 Feb', subject: 'Students list: upload problem' };
  const fill = (x: string) => x.split(/(\{\w+\})/).map((p, k) => /^\{\w+\}$/.test(p) ? <mark key={k}>{V[p.slice(1, -1)]}</mark> : p);
  return (
    <>
      <div className="ahead"><div><h2>Email <em>templates</em></h2><p className="welcome">Every email the site sends (13), as the school will see it. Gold words are filled in automatically. Wording is a draft for you to change.</p></div>
        <select className="pvsel" value={sid} onChange={e => setSid(e.target.value)} aria-label="Sample school">{SCHOOLS.map(x => <option key={x.id} value={x.id}>{x.name.split(',')[0]}</option>)}</select></div>
      <div className="etpl">
        <div className="box elist">{TPL.map((x, k) => <button key={x.k} className={'eschool' + (k === i ? ' on' : '')} onClick={() => setI(k)}>{x.k}<i className={'emode' + (x.auto ? ' auto' : '')}>{x.auto ? 'Automatic' : 'You review'}</i><small>{x.when}</small></button>)}</div>
        <div className="email">
          <div className="emode-line">{t.auto ? 'Automatic: the site sends this by itself, in this format.' : 'You review: when you click the button, this opens with the text ready, you can change anything, then click Send.'}</div>
          <div className="emeta"><span>From: <b>Silicon Valley AI &lt;admin@siliconvalleyai.tech&gt;</b></span><span>To: <b>{s.email}</b></span><span>Subject: <b>{fill(t.subj)}</b></span></div>
          <div className="ebody">
            <div className="ehead"><img className="ebadge" src="/img/badge.webp" alt="" /><img src="/img/banner.webp" alt="Silicon Valley AI" /></div>
            {t.body.map((p, k) => <p key={k}>{fill(p)}</p>)}
            {t.btn && <p><span className="ebtn">{t.btn}</span></p>}
            <p>With thanks,<br />W. Parke Cole<br />Silicon Valley AI</p>
            <p className="efoot">Silicon Valley AI is a trade name of RAD Technology LLC (Wyoming, USA). Replies to this email reach the SVAI team.</p>
          </div>
        </div>
      </div>
    </>
  );
}
