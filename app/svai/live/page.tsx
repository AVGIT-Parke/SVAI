import Panel from '@/components/Panel';
import AdminTabs from '@/components/admin/AdminTabs';
import TestDay from '@/components/admin/TestDay';
/* SVAI-16 Live monitor */
export default function Page() { return (<Panel id="svai-16" inner="area"><AdminTabs /><TestDay /></Panel>); }
