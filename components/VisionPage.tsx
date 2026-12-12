'use client';
/* SV-07 Student Vision 2027 (William's text, 26-12-10). Four full screens chosen from the side menu:
   SV-07a A Vision, SV-07b For Students, SV-07c For Teachers, SV-07d For Schools (with the timeline).
   English, with Hindi under each title (Hindi to be checked by the India partner). */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Arrow from './Arrow';

const IDS = ['vision', 'students', 'teachers', 'schools'];

export default function VisionPage() {
  const [on, setOn] = useState('vision');
  useEffect(() => {
    const f = () => { const h = location.hash.slice(1); setOn(IDS.includes(h) ? h : 'vision'); };
    f(); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f);
  }, []);
  const P = ({ id, children }: { id: string; children: React.ReactNode }) => (
    <section className={'panel vpanel' + (on === id ? ' on' : '')} id={id} aria-hidden={on !== id}>
      <div className="in" key={on === id ? id + '-on' : id}>{children}</div>
    </section>
  );
  const Next = ({ to, t }: { to: string; t: string }) => <a className="btn line next" href={'#' + to}>{t} <Arrow /></a>;

  return (
    <>
      <p className="vtitle">Student Vision 2027</p>
      <P id="vision">
        <div className="vhero">
          <div>
            <p className="vkick">A vision &middot; <span lang="hi">एक विज़न</span></p>
            <h2>AI learning in every <em>student&rsquo;s pocket.</em></h2>
            <p className="vhi" lang="hi">हर विद्यार्थी की जेब में AI की पढ़ाई।</p>
            <p className="vlead">The SVAI preparatory tests are one step. The SVAI certificate: a stepping stone to a better future.</p>
            <p className="vlead">Next, SVAI comes to the students&rsquo; phones, providing enhanced methods of learning, both inside and outside the classroom. SVAI provides much more than just a certificate: AI becomes real in their hands.</p>
            <Next to="students" t="See it for students" />
          </div>
          <div className="phone" aria-label="Sample phone screen">
            <div className="pscreen">
              <div className="pstats"><span><b>5 min</b>a day</span><span><b>12 days</b>in a row</span></div>
              <p className="ptitle">Today&rsquo;s practice</p>
              <p className="pq"><small>Question 3 of 5 &middot; Unit 3, Machine learning</small>A music app suggests songs you might like. What is it using?</p>
              <ul className="pa"><li>A. A fixed list of songs</li><li className="ok">B. Patterns in what you played &#10003;</li><li>C. Random choice</li></ul>
              <p className="psave">Saved on your phone. Sends when the signal returns.</p>
            </div>
          </div>
        </div>
      </P>

      <P id="students">
        <p className="vkick">For students &middot; <span lang="hi">विद्यार्थियों के लिए</span></p>
        <h2>Practice anywhere, <em>on their own phone.</em></h2>
        <p className="vhi" lang="hi">कहीं भी अभ्यास करें, अपने फ़ोन पर।</p>
        <p className="vlead wide">Most students in India carry a phone. SVAI turns a few spare minutes into steady AI learning, matched to the CBSE syllabus they are already studying. The SVAI cellular toolset will get to know each student: what they enjoy, where they do well and where they need help. It then shapes their practice around them, with hands-on, audio and visual ways to learn.</p>
        <div className="six three">
          <div><h3>Five-minute lessons</h3><p>Short lessons and mock tests for CBSE AI 417 and 843. Practice on the bus, at home, or between classes.</p></div>
          <div><h3>In their language</h3><p>Hindi and English first, with more Indian languages to follow, so no student is left behind by the words.</p></div>
          <div><h3>Works on weak internet</h3><p>Lessons download ahead. Answers are kept on the phone and sent when the signal comes back.</p></div>
        </div>
        <p className="vnote">Their SVAI certificate lives on the phone, ready to show anyone.</p>
        <Next to="teachers" t="See it for teachers" />
      </P>

      <P id="teachers">
        <div className="vteach">
          <div>
            <p className="vkick">For teachers &middot; <span lang="hi">शिक्षकों के लिए</span></p>
            <h2>A live quiz, a clear picture of <em>every student in the class.</em></h2>
            <p className="vhi" lang="hi">लाइव क्विज़, कक्षा के हर विद्यार्थी की साफ़ तस्वीर।</p>
            <p className="vlead">SVAI becomes a teaching partner in the classroom, with quickly quantifiable homework that can be seen instantly by the teachers. SVAI provides more than just certificates.</p>
            <ol className="vsteps">
              <li>The teacher starts a five-question quiz. Students answer on their phones in seconds.</li>
              <li>The board shows which topics the class understands, and which to teach again.</li>
              <li>Ready-made lessons matched to CBSE 417 and 843 save hours of planning.</li>
            </ol>
            <p className="vnote">Less marking. More teaching.</p>
            <Next to="schools" t="See it for schools" />
          </div>
          <div className="board" aria-label="Sample class quiz board">
            <p className="bhead"><b>Class 10 B &middot; Live quiz</b><span>28 of 32 answered</span></p>
            {[['AI project cycle', 86], ['Data and patterns', 74], ['Neural networks', 41], ['AI ethics', 79]].map(([t, v]) => (
              <div className="vbar" key={t as string}><span>{t}</span><i><b style={{ width: v + '%' }} className={(v as number) < 50 ? 'low' : ''} /></i><em>{v}%</em></div>
            ))}
            <p className="bsug">Suggestion: spend 10 minutes on neural networks tomorrow.</p>
          </div>
        </div>
      </P>

      <P id="schools">
        <p className="vkick">For schools &middot; <span lang="hi">विद्यालयों के लिए</span></p>
        <h2>Progress you can see, <em>year after year.</em></h2>
        <p className="vhi" lang="hi">साल दर साल दिखती प्रगति।</p>
        <p className="vlead wide">Principals see how their students grow in AI, class by class and year by year, allowing the feedback and fine-tuning of education, and showing parents a real, quantifiable result.</p>
        <h3 className="vtl-h">Where we are going. <span lang="hi">हम कहाँ जा रहे हैं।</span></h3>
        <ol className="vtl">
          <li className="now"><b>January to February 2027</b><span>First certification season, in schools.</span></li>
          <li><b>May to June 2027</b><span>Practice and mock tests on students&rsquo; phones.</span></li>
          <li><b>October to November 2027</b><span>Classroom tools for teachers: live quizzes and lessons.</span></li>
        </ol>
        <p className="vsmall">Dates are plans, not promises. Founding schools help shape them.</p>
        <div className="vcta">
          <Link className="btn gold" href="/register-your-school">Be a founding school <Arrow /></Link>
          <Link className="btn line" href="/contact">Talk to us <Arrow /></Link>
        </div>
      </P>
    </>
  );
}
