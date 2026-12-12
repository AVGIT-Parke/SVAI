import Panel from '@/components/Panel';
import AdminTabs from '@/components/admin/AdminTabs';
import Payments from '@/components/admin/Payments';
/* SVAI-11c Invoices and payments */
export default function Page() { return (<Panel id="svai-11c" inner="area"><AdminTabs /><Payments /></Panel>); }
