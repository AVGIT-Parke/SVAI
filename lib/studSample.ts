/* Student area (STUD-30..33) sample data for the draft and sales demo. Nothing here is real.
   Test format is the working assumption from SVAI-6 (12-09, not final): 120 questions, about 30 seconds each,
   60 minutes, no skipping, an answer is locked once the student moves on. */
export const STUD = {
  school: 'Delhi Public School, Bengaluru East',
  lab: 'Computer Lab 2',
  when: '10 January 2027, 9:30 AM',
  first: 'Ananya',
  computer: 6,
  test: 'Artificial Intelligence, CBSE 417, Class 9-10',
  total: 120,
  minutes: 60,
};

export type Q = { q: string; a: [string, string, string, string] };
/* Sample questions in the SVAI-6 style (short, readable in about 10 seconds). Repeated to fill 120 in the demo. */
export const SAMPLE_Q: Q[] = [
  { q: 'A phone unlocks when it sees its owner\'s face. Which part of AI is this?', a: ['Computer vision', 'Speech recognition', 'Data entry', 'Spreadsheets'] },
  { q: 'Which of these is an example of a chatbot?', a: ['A railway enquiry assistant that answers typed questions', 'A ceiling fan with a remote', 'A printed train timetable', 'A calculator'] },
  { q: 'In the AI project cycle, what comes right after Problem Scoping?', a: ['Data Acquisition', 'Evaluation', 'Deployment', 'Modelling'] },
  { q: 'A shop keeps a list of what each customer bought. What kind of data is this?', a: ['Structured data', 'A photograph', 'A song', 'Handwriting'] },
  { q: 'Which question is about AI ethics?', a: ['Is the app fair to every student?', 'How fast is the processor?', 'What colour is the screen?', 'How heavy is the laptop?'] },
  { q: 'Rohan\'s music app suggests songs he may like. What does it mainly use?', a: ['His past listening data', 'The weather', 'His school timetable', 'The battery level'] },
  { q: 'What does NLP stand for in AI?', a: ['Natural Language Processing', 'New Logic Program', 'Number List Printing', 'Network Line Protocol'] },
  { q: 'A model is right on 90 of 100 test pictures. What is its accuracy?', a: ['90%', '9%', '10%', '100%'] },
  { q: 'Which of these is NOT a domain of AI taught in CBSE 417?', a: ['Plumbing', 'Computer vision', 'Natural language processing', 'Data science'] },
  { q: 'Before training a model, why do we clean the data?', a: ['To remove mistakes and missing values', 'To make the file bigger', 'To change the font', 'To add more colours'] },
  { q: 'A farmer\'s app spots crop disease from leaf photos. What does it learn from?', a: ['Many labelled leaf photos', 'The farmer\'s phone number', 'Rainfall songs', 'The village map only'] },
  { q: 'Which is the best example of AI helping in healthcare?', a: ['Reading X-rays to flag possible problems', 'Printing hospital bills', 'Painting hospital walls', 'Locking the hospital gate'] },
];
export const question = (n: number): Q => SAMPLE_Q[(n - 1) % SAMPLE_Q.length];

/* Demo memory between the student pages (on test day this lives on the computer, so answers survive a dropped internet). */
const K = 'svaiStudDemo';
export type Run = { answers: (number | null)[]; endsAt: number; stopped?: 'finish' | 'time' | 'teacher' };
export const loadRun = (): Run | null => { try { return JSON.parse(sessionStorage.getItem(K) || 'null'); } catch { return null; } };
export const saveRun = (r: Run) => { try { sessionStorage.setItem(K, JSON.stringify(r)); } catch {} };
export const clearRun = () => { try { sessionStorage.removeItem(K); } catch {} };
