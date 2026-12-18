/* "Coming later" box (William 12-13): future features, greyed, dashed, faded, not clickable.
   Uses the site-wide .later / .latertag look from globals.css (one style everywhere); "later box" adds a block layout
   for dashboard boxes. Use: <ComingLater title="Give a quick quiz"><p>One line on what it will do.</p></ComingLater> */
export default function ComingLater({ title, children, className }: { title: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={'later box' + (className ? ' ' + className : '')} aria-disabled="true" title="Coming later: not part of the first test season">
      <div className="laterhead"><b>{title}</b><span className="latertag">Coming later</span></div>
      {children}
    </div>
  );
}
