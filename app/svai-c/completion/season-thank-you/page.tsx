import Panel from '@/components/Panel';
import CTabs from '@/components/adminc/CTabs';
import CHead from '@/components/adminc/CHead';
import { SeasonKudos } from '@/components/adminc/Completion';
/* Version C: /svai-c/completion/season-thank-you */
export default function Page() { return (<Panel id="svai-c12f" inner="area"><CTabs /><SeasonKudos head={<CHead t="School" e="Kudos" s="End-of-season thank-you" />} lead="When a school’s scores and certificates are released, it shows Ready to send here, with a gold dot on the Completion dashboard. Check the email, change it if you like, then send." /></Panel>); }
