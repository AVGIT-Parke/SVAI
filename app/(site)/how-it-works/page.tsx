import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

const LANES: [string, string, string[]][] = [
  ['Principal', 'Runs the school’s account', ['Register your school with Silicon Valley AI.', 'Add your students by badge number and confirm parent consent.', 'Name the teachers and pick test dates and time slots.', 'Pay the invoice in rupees by 5 January.', 'See results and print certificates for your students.']],
  ['Teacher', 'Runs the room on test day', ['Get your sign-in from your principal.', 'Open the test room on the lab laptops.', 'Give students the test code when everyone is ready.', 'Start the clock. It stops by itself at 60 minutes.']],
  ['Student', 'Takes the test, earns the certificate', ['Get your badge number and PIN from your school.', 'Sign in on a school laptop, in the test room.', 'Enter the teacher’s code and answer the questions. Answers save as you go.', 'Receive your certificate from your principal after results are checked.']],
];

export default function HowItWorks() {
  return (
    <Panel id="how">
      <h2>How it works</h2>
      <p className="intro">Three people use this site. Here is what each one does, from sign-up to certificate.</p>
      <div className="lanes">
        {LANES.map(([name, job, steps], i) => (
          <div key={name} className={'lane l' + i}>
            <h3>{name}</h3>
            <p className="job">{job}</p>
            <ol>{steps.map((s, k) => <li key={k} style={{ animationDelay: 300 + i * 120 + k * 80 + 'ms' }}>{s}</li>)}</ol>
          </div>
        ))}
      </div>
      <Link className="btn line next" href="/for-schools">What it does for schools <Arrow /></Link>
    </Panel>
  );
}
