/* Teacher test day = 4 steps (William 12-18): 1 Get the room ready, 2 Run the test, 3 Close the room, 4 Session report.
   Draft only: the step is kept in sessionStorage so the sidebar, dashboard and pages agree.
   0 room not opened yet · 1 room open (getting ready) · 2 test running · 3 test over, room still open · 4 room closed, report to sign · 5 signed off */
export const STEPS = [
  { n: 1, name: 'Get the room ready', sub: 'Opens 30 minutes before the test. Read out the code, check names' },
  { n: 2, name: 'Run the test', sub: 'Start the clock, watch the tiles, clear alerts' },
  { n: 3, name: 'Close the room', sub: 'When the clock reaches 60:00, close the room' },
  { n: 4, name: 'Session report', sub: 'Check what happened, then sign it off' },
];
export const getStep = (): number => { try { return Number(sessionStorage.getItem('teachStep') || 0); } catch { return 0; } };
export const setStep = (s: number) => { try { sessionStorage.setItem('teachStep', String(s)); } catch {} ; dispatchEvent(new Event('teachstep')); };
