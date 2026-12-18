import Link from 'next/link';
import Panel from '@/components/Panel';
import CHead from '@/components/adminc/CHead';
import CTabs from '@/components/adminc/CTabs';
import Messages from '@/components/admin/Messages';
/* Version C: /svai-c/action/responding */
export default function Page() { return (<Panel id="svai-11d" inner="area"><CTabs /><Messages head={<CHead t="School" e="Messages" s="Response to miscellaneous questions" />} lead={<>One inbox: the public Contact form, and Message SVAI from principals and teachers. Each sender is stamped automatically. Email threads and email history for each school are in <Link href="/svai-c/action/email-history">Email History</Link> (SVAI-11g).</>} /></Panel>); }
