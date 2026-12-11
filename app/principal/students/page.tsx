import Panel from '@/components/Panel';
import StudentGrid from '@/components/StudentGrid';

/* PRIN-22 Enter Student Data (was PRIN-21 until 12-11): spreadsheet-style list inside the site */
export default function Students() {
  return (
    <Panel id="prin-21" inner="area">
      <StudentGrid />
    </Panel>
  );
}
