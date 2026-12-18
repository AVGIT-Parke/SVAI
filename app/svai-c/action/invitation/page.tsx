import Panel from '@/components/Panel';
import CHead from '@/components/adminc/CHead';
import CTabs from '@/components/adminc/CTabs';
import Invites from '@/components/admin/Invites';
/* Version C: /svai-c/action/invitation */
export default function Page() { return (<Panel id="svai-11a" inner="area"><CTabs /><Invites head={<CHead t="School" e="Invitation" s="Invite a principal" />} lead="The system emails the principal with a link and a 6-digit PIN needed for registration. Copies of the email template are in Settings." find /></Panel>); }
