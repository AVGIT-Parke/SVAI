import Panel from '@/components/Panel';
import CTabs from '@/components/adminc/CTabs';
import CHead from '@/components/adminc/CHead';
import { CertsReleased } from '@/components/adminc/Completion';
/* Version C: /svai-c/completion/certificates-sent */
export default function Page() { return (<Panel id="svai-c12d" inner="area"><CTabs /><CertsReleased head={<CHead t="Certificates" e="Released" s="By school and grade" />} lead="The overview above; the chosen school’s grades below. Make the certificates, then release them to the principal." /></Panel>); }
