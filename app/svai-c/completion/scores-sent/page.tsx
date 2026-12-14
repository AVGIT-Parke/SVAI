import Panel from '@/components/Panel';
import CTabs from '@/components/adminc/CTabs';
import CHead from '@/components/adminc/CHead';
import { ScoresReleased } from '@/components/adminc/Completion';
/* Version C: /svai-c/completion/scores-sent */
export default function Page() { return (<Panel id="svai-c12c" inner="area"><CTabs /><ScoresReleased head={<CHead t="Scores" e="Released" s="By school, test date and grade" />} lead="Schools test over several days and four grades. Pick a school above to see each test date and grade below." /></Panel>); }
