import Panel from '@/components/Panel';
import CTabs from '@/components/adminc/CTabs';
import CHead from '@/components/adminc/CHead';
import Results from '@/components/admin/Results';
/* Version C: /svai-c/completion/by-school */
export default function Page() { return (<Panel id="svai-17a" inner="area"><CTabs /><Results head={<CHead t="School" e="Results" s="Check and release each session" />} noCerts lead="Every finished session starts HELD. Check it, then release it, no sooner than 24 hours after the test." /></Panel>); }
