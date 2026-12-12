import Panel from '@/components/Panel';
import MessageSVAI from '@/components/MessageSVAI';
export default function Page() {
  return (
    <Panel id="teach-message">
      <MessageSVAI back="/teacher" topics={['Test room problem', 'A student cannot log in', 'Test day timing', 'Something else']}
        from={[['Name', 'Mr. Ravi Kumar'], ['Role', 'Teacher'], ['School', 'Delhi Public School, Bengaluru East'], ['Room', 'Computer Lab 1, 14 Jan, 9:30']]} />
    </Panel>
  );
}
