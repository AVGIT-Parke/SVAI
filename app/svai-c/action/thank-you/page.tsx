import Panel from '@/components/Panel';
import CHead from '@/components/adminc/CHead';
import CTabs from '@/components/adminc/CTabs';
import ThankYou from '@/components/adminc/ThankYouC';
/* Version C: /svai-c/action/thank-you */
export default function Page() { return (<Panel id="svai-b11e" inner="area"><CTabs /><ThankYou head={<CHead t="School" e="Congratulations" s="Send thank-you emails" />} /></Panel>); }
