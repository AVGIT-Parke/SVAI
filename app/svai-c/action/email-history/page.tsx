import Panel from '@/components/Panel';
import CHead from '@/components/adminc/CHead';
import CTabs from '@/components/adminc/CTabs';
import EmailHistory from '@/components/adminc/EmailHistory';
/* Version C: /svai-c/action/email-history */
export default function Page() { return (<Panel id="svai-c11g" inner="area"><CTabs /><EmailHistory head={<CHead t="Email" e="History" s="Correspondence by school" />} /></Panel>); }
