import Panel from '@/components/Panel';
import ComputerCheckin from '@/components/ComputerCheckin';

/* PRIN-26 Computers checked in v2 (12-11, 7C T28): Step 6, computer picture per lab; each seat turns green when its computer checks in */
export default function Computers() {
  return (
    <Panel id="prin-26" inner="area">
      <ComputerCheckin />
    </Panel>
  );
}
