import Panel from '@/components/Panel';
import MessageSVAI from '@/components/MessageSVAI';
export default function Page() {
  return (
    <Panel id="prin-message">
      <MessageSVAI back="/principal" topics={['Students and badges', 'Test dates and rooms', 'Invoice and payment', 'Results and certificates', 'Something else']}
        from={[['Name', 'Dr. Anita Rao'], ['Role', 'Principal'], ['School', 'Delhi Public School, Bengaluru East'], ['Email', 'principal@dpsbe.edu.in']]} />
    </Panel>
  );
}
