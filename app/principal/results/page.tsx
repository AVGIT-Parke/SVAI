import Panel from '@/components/Panel';
import ResultsGrid from '@/components/ResultsGrid';

/* PRIN-27 Results and Certificates v1 (12-11, 7C T29): read-only results sheet with score, result band and certificate ticks */
export default function Results() {
  return (
    <Panel id="prin-27" inner="area">
      <ResultsGrid />
    </Panel>
  );
}
