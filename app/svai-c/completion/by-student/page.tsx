import Panel from '@/components/Panel';
import CTabs from '@/components/adminc/CTabs';
import CHead from '@/components/adminc/CHead';
import StudentList from '@/components/admin/StudentList';
/* Version C: /svai-c/completion/by-student */
export default function Page() { return (<Panel id="svai-12b" inner="area"><CTabs /><StudentList head={<CHead t="Student" e="Results" s="Every student, every school" />} lead="Every student in every school: who is booked, who has tested, scores and certificates." /></Panel>); }
