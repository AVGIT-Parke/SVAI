import Panel from '@/components/Panel';
import ComputerCheckin from '@/components/ComputerCheckin';

/* PRIN-26 Computers checked in v1 (12-11, 7C T27): Step 6, seat picture per lab; each seat turns green when its computer checks in */
export default function Computers() {
  return (
    <Panel id="prin-26" inner="area">
      <ComputerCheckin />
    </Panel>
  );
}
