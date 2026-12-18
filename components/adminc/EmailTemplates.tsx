'use client';
/* SVAI-13i (Version C) Email templates: what every email the site sends looks like, with a sample school filled in (gold = filled in automatically). Draft wording. */
import { useState } from 'react';
import { SCHOOLS } from '@/lib/adminSample';
type T = { k: string; who: string; page: string; why: string; when: string; subj: string; body: string[]; btn?: string; auto?: boolean };
const TPL: T[] = [
  { k: 'Invitation', who: 'Principal', page: 'SVAI-11a School Invitation', why: 'Opens the door: the principal needs the PIN to register. Without this email nobody can sign up.', when: 'You click Send invite (Stage 1)', subj: 'Your invitation to the Silicon Valley AI test', body: ['Dear {principal},', '{school} is invited to the Silicon Valley AI certificate test for Classes 9 to 12, held at your school in January.', 'Your registration PIN is {pin}. It works once, only with this email address, for 14 days.'], btn: 'Register your school' },
  { k: 'Email code', who: 'Principal', page: 'SV-01b Registration', why: 'Proves the email address really belongs to the principal before the school is set up.', auto: true, when: 'Principal registers (SV-01b)', subj: 'Your Silicon Valley AI code: {code}', body: ['Your code is {code}. Type it on the registration page to confirm this email address.', 'If you did not ask for this, you can ignore this email.'] },
  { k: 'Welcome (approved)', who: 'Principal', page: 'SVAI-11b School Registration', why: 'Tells the principal their registration was checked and they can start Step 1.', when: 'You click Approve (Stage 2)', subj: '{school} is approved', body: ['Dear {principal},', 'Your school is approved. Log in to start Step 1: School numbers and test dates.', 'Your username is this email address.'], btn: 'Open your dashboard' },
  { k: 'Missing details', who: 'Principal', page: 'SVAI-11b School Registration', why: 'Used when the CBSE or ISC number or codes can’t be confirmed. Change the middle line to say what is missing.', when: 'You click Ask for missing details', subj: 'One more detail for your registration', body: ['Dear {principal},', 'We could not confirm your CBSE affiliation number. Please reply with a photo of your affiliation letter.'] },
  { k: 'Invoice', who: 'Principal', page: 'SVAI-11d School Invoicing', why: 'Carries the amount and the Pay now link. The price per student comes from that school’s own price.', when: 'You click Send invoice (Stage 4)', subj: 'SVAI invoice for {students} students: {amount}', body: ['Dear {principal},', 'Your invoice for {students} students at {rate} each is {amount}. Please pay by 5 January.', 'Invoice from RAD Technology LLC, doing business as Silicon Valley AI.'], btn: 'Pay now' },
  { k: 'Payment reminder', who: 'Principal', page: 'SVAI-11d School Invoicing', why: 'Goes by itself 10 days before 5 Jan if the school hasn’t paid. You can also send one by hand from 11d.', auto: true, when: '10 days before 5 Jan, if not paid', subj: 'Reminder: SVAI payment due 5 Jan', body: ['Dear {principal},', 'A gentle reminder that {amount} is due by 5 January. If you have already paid, thank you, and please ignore this.'], btn: 'Pay now' },
  { k: 'Payment received', who: 'Principal', page: 'SVAI-11d School Invoicing', why: 'The receipt. It also confirms the test dates.', auto: true, when: 'You click Mark paid', subj: 'Payment received, thank you', body: ['Dear {principal},', 'We have received {amount}. Your receipt number is {ref}. Your test dates are confirmed.'] },
  { k: 'Teacher sign-up', who: 'Teacher', page: 'PRIN-23 Teachers', why: 'Sent when the principal adds a teacher. The code lets the teacher make their own login.', auto: true, when: 'Principal adds a teacher (PRIN-23)', subj: 'Your teacher sign-up code for {school}', body: ['{principal} has added you as a test teacher at {school}.', 'Your sign-up code is {code}. It lasts 7 days.'], btn: 'Sign up' },
  { k: 'Thank you (ready)', who: 'Principal', page: 'SVAI-11e School Kudos', why: 'Thanks the school for finishing onboarding and trusting us. Not business-critical, but it sets the tone.', when: 'You click Send thank-you (Action, Stage 5)', subj: 'Thank you for getting {school} ready', body: ['Dear {principal},', 'Thank you for getting {school} ready for the Silicon Valley AI test, and for trusting us with the work. Your school is fully set up.', 'We will be with you on test day, and you can reach us any time through Message SVAI.'] },
  { k: 'Results released', who: 'Principal', page: 'SVAI-12a Completed School Tests', why: 'Goes when you release scores and certificates. The principal then decides who receives a certificate.', auto: true, when: 'You click Release', subj: 'Results for {school} are ready', body: ['Dear {principal},', 'Your results are ready. Choose who receives a certificate on your Results page.'], btn: 'See results' },
  { k: 'Retest offer', who: 'Principal', page: 'SVAI-12d Retests', why: 'Offers retest dates to absent or not-passed students. The principal answers on their Results page.', when: 'You offer a retest date', subj: 'Retest date for {school}', body: ['Dear {principal},', 'Students who were absent or did not pass can retest on {date}. Book them on your Test dates page.'], btn: 'Book retests' },
  { k: 'Season thank you', who: 'Principal', page: 'SVAI-12e Season thank you', why: 'Closes the season and reminds the school we are with them all year.', when: 'You click Send season thank-you (Completion)', subj: 'Thank you for a wonderful season, {school}', body: ['Dear {principal},', 'Thank you for a wonderful testing season at {school}.', 'Our work together does not stop here: we are with you all year, to help your teachers and students in any way we can.'], btn: 'Message SVAI' },
  { k: 'Reply to a message', who: 'Principal', page: 'SVAI-11f School Messages', why: 'Your answer to a message the school sent through Message SVAI. Teachers get the same email if they wrote.', when: 'You reply in Responding', subj: 'Re: {subject}', body: ['Dear {principal},', '(Your reply text goes here.)', 'You can also see this on your Message SVAI page.'] },
  { k: 'Contact form reply', who: 'General public', page: 'SV-02 Contact / SVAI-11f', why: 'For anyone who wrote through the public Contact page: a parent, a school not yet invited, a reporter.', when: 'You reply to a Contact form message', subj: 'Re: your message to Silicon Valley AI', body: ['Dear {name},', 'Thank you for writing to Silicon Valley AI.', '(Your reply text goes here.)'] },
];
const WHO = ['Principal', 'Teacher', 'Student', 'General public'];
export default function EmailTemplates() {
  const [i, setI] = useState(0), [sid, setSid] = useState('dps'), [q, setQ] = useState('');
  const [info, setInfo] = useState(false);
  const s = SCHOOLS.find(x => x.id === sid)!, t = TPL[i];
  const V: Record<string, string> = { principal: s.principal, name: 'Mr. Sharma', school: s.name.split(',')[0], pin: '482913', code: '7K4Q2P', students: String(s.students), rate: '₹4,250', amount: '₹' + (s.students * 4250).toLocaleString('en-IN'), ref: 'EXP-20419', date: '3 Feb', subject: 'Students list: upload problem' };
  const fill = (x: string) => x.split(/(\{\w+\})/).map((p, k) => /^\{\w+\}$/.test(p) ? <mark key={k}>{V[p.slice(1, -1)]}</mark> : p);
  const find = (v: string) => { setQ(v); const m = SCHOOLS.find(x => x.name.toLowerCase().startsWith(v.trim().toLowerCase()) || x.name.toLowerCase().includes(v.trim().toLowerCase())); if (v.trim() && m) setSid(m.id); };
  const to = t.who === 'Teacher' ? 'teacher.name@' + s.email.split('@')[1] : t.who === 'General public' ? 'parent.sharma@gmail.com' : s.email;
  return (
    <>
      <div className="ahead"><div><h2>Email <em>templates</em></h2><p className="welcome">Every email the site sends ({TPL.length}), grouped by who gets it, as they will see it. Gold words are filled in automatically. Click an email to see when and why it goes. Wording is a draft for you to change.</p></div>
        <label className="daypick" style={{ marginLeft: 0, whiteSpace: 'nowrap' }}>Sample school <input list="etpl-schools" value={q} placeholder={s.name.split(',')[0]} onChange={e => find(e.target.value)} aria-label="Find a sample school" /></label>
        <datalist id="etpl-schools">{SCHOOLS.map(x => <option key={x.id} value={x.name.split(',')[0]} />)}</datalist></div>
      <div className="etpl3">
        <div className="box elist">{WHO.map(w => { const ks = TPL.map((x, k) => [x, k] as const).filter(([x]) => x.who === w); return <div key={w}><h5 className="egrp">{w}</h5>
          {ks.length ? ks.map(([x, k]) => <button key={x.k} className={'eschool' + (k === i ? ' on' : '')} onClick={() => { setI(k); setInfo(true); }}>{x.k}<i className={'emode' + (x.auto ? ' auto' : '')}>{x.auto ? 'Automatic' : 'You review'}</i><small>{x.when}</small></button>)
            : <p className="enone">{w === 'Student' ? 'None: students get no emails. Their scores and certificates go through the principal.' : 'None yet.'}</p>}</div>; })}</div>
        <div className="email">
          <div className="emeta"><span>From: <b>Silicon Valley AI &lt;admin@siliconvalleyai.tech&gt;</b></span><span>To: <b>{to}</b></span><span>Subject: <b>{fill(t.subj)}</b></span></div>
          <div className="ebody">
            <div className="ehead"><img className="ebadge" src="/img/badge.webp" alt="" /><img src="/img/banner.webp" alt="Silicon Valley AI" /></div>
            {t.body.map((p, k) => <p key={k}>{fill(p)}</p>)}
            {t.btn && <p><span className="ebtn">{t.btn}</span></p>}
            <p>With thanks,<br />W. Parke Cole<br />Silicon Valley AI</p>
            <p className="efoot">Silicon Valley AI is a trade name of RAD Technology LLC (Wyoming, USA). Replies to this email reach the SVAI team.</p>
          </div>
        </div>
        <div className={'box einfo' + (info ? ' show' : '')} key={i}>
          {info ? <>
            <h4>{t.k}</h4>
            <dl>
              <dt>Goes to</dt><dd>{t.who}</dd>
              <dt>When</dt><dd>{t.when}</dd>
              <dt>Sent from</dt><dd>{t.page}</dd>
              <dt>How</dt><dd>{t.auto ? 'Automatic: the site sends it by itself, in this format.' : 'You review: when you click the button, it opens with this text ready. Change anything, then click Send.'}</dd>
              <dt>Why it matters</dt><dd>{t.why}</dd>
              <dt>Gold words</dt><dd>Filled in for each school: names, numbers, dates and links.</dd>
            </dl>
            <button className="btn line mini" onClick={() => setInfo(false)}>Close</button>
          </> : <p className="enone" style={{ margin: 0 }}>Click an email on the left to see when it goes, who gets it, and why.</p>}
        </div>
      </div>
    </>
  );
}
