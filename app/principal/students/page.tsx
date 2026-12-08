import Panel from '@/components/Panel';
import StudentGrid from '@/components/StudentGrid';

/* PRIN-21 Enter Student Data v3 (12-08): spreadsheet-style list inside the site */
export default function Students() {
  return (
    <Panel id="prin-21" inner="area">
      <StudentGrid />
    </Panel>
  );
}
