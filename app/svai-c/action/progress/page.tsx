import Panel from '@/components/Panel';
import CHead from '@/components/adminc/CHead';
import CTabs from '@/components/adminc/CTabs';
import Progress from '@/components/admin/Progress';
/* Version C: /svai-c/action/progress */
export default function Page() { return (<Panel id="svai-12a" inner="area"><CTabs /><Progress head={<CHead t="School" e="Progress" s="School readiness progression" />} /></Panel>); }
