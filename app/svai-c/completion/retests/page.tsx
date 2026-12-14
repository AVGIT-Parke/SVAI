import Panel from '@/components/Panel';
import CTabs from '@/components/adminc/CTabs';
import CHead from '@/components/adminc/CHead';
import { RetestOffer } from '@/components/adminc/Completion';
/* Version C: /svai-c/completion/retests */
export default function Page() { return (<Panel id="svai-c12e" inner="area"><CTabs /><RetestOffer head={<CHead t="School Retest" e="Offer" s="Offer emailed, date confirmed" />} lead="Students who were absent or did not pass get one retest. Two lines per school: the offer emailed to the principal, then the date they confirm." /></Panel>); }
