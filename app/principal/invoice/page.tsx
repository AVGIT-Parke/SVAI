import Panel from '@/components/Panel';
import PaySvai from '@/components/PaySvai';

/* PRIN-25 Pay SVAI v1 (12-11, 7C T24): Step 5, invoice emailed with payment link; turns green when SVAI marks paid */
export default function Invoice() {
  return (
    <Panel id="prin-25" inner="area">
      <PaySvai />
    </Panel>
  );
}
