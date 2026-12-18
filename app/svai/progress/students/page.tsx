import Panel from '@/components/Panel';
import AdminTabs from '@/components/admin/AdminTabs';
import StudentList from '@/components/admin/StudentList';
/* SVAI-12b All students */
export default function Page() { return (<Panel id="svai-12b" inner="area"><AdminTabs /><StudentList /></Panel>); }
