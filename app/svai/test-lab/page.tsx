import Panel from '@/components/Panel';
import AdminTabs from '@/components/admin/AdminTabs';
import { MockUsers } from '@/components/admin/TestLab';
/* SVAI-15a Test lab: be a mock user */
export default function Page() { return (<Panel id="svai-15a" inner="area"><AdminTabs /><MockUsers /></Panel>); }
