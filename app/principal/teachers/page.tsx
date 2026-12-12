import Panel from '@/components/Panel';
import TeacherSetup from '@/components/TeacherSetup';

/* PRIN-23 Teachers v1 (12-11, 7C T19): Step 3, add teachers + choose a supervisor for each session */
export default function Teachers() {
  return (
    <Panel id="prin-23" inner="area">
      <TeacherSetup />
    </Panel>
  );
}
