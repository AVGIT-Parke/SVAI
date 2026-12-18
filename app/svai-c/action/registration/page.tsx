import Panel from '@/components/Panel';
import CHead from '@/components/adminc/CHead';
import CTabs from '@/components/adminc/CTabs';
import Registrations from '@/components/admin/Registrations';
/* Version C: /svai-c/action/registration */
export default function Page() { return (<Panel id="svai-11b" inner="area"><CTabs /><Registrations head={<CHead t="School" e="Registration" s="Check the new registrations" />} lead="Check the validity of each registration: its CBSE or ISC number and codes. Then approve it or ask for missing details." /></Panel>); }
