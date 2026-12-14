import Panel from '@/components/Panel';
import CHead from '@/components/adminc/CHead';
import CTabs from '@/components/adminc/CTabs';
import Payments from '@/components/admin/Payments';
/* Version C: /svai-c/action/invoicing */
export default function Page() { return (<Panel id="svai-11c" inner="area"><CTabs /><Payments head={<CHead t="School" e="Invoicing" s="Invoice and payment status" />} find /></Panel>); }
