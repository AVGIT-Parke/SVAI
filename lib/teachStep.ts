/* Teacher test day = 3 steps (William 12-18): 1 Get the room ready, 2 Run the test, 3 Close and sign off.
   Draft only: the step is kept in sessionStorage so the sidebar, dashboard and pages agree.
   0 room not opened yet · 1 room open (getting ready) · 2 test running · 3 test over (report to sign) · 4 signed off */
export const STEPS = [
  { n: 1, name: 'Get the room ready', sub: 'Open the room, read out the code, check names' },
  { n: 2, name: 'Run the test', sub: 'Start the clock, watch the tiles, clear alerts' },
  { n: 3, name: 'Close and sign off', sub: 'Check the report and sign it off' },
];
export const getStep = (): number => { try { return Number(sessionStorage.getItem('teachStep') || 0); } catch { return 0; } };
export const setStep = (s: number) => { try { sessionStorage.setItem('teachStep', String(s)); } catch {} ; dispatchEvent(new Event('teachstep')); };
