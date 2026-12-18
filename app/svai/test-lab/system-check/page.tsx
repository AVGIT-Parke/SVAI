import Panel from '@/components/Panel';
import AdminTabs from '@/components/admin/AdminTabs';
import { SystemCheck } from '@/components/admin/TestLab';
/* SVAI-15b Test lab: system check */
export default function Page() { return (<Panel id="svai-15b" inner="area"><AdminTabs /><SystemCheck /></Panel>); }
