/* Shared "Coming later" box (William 12-13): a greyed, dashed, faded box with a small COMING LATER tag,
   not clickable. Marks future features (quizzes, practice, progress tracking) that are not being built now.
   Use: <ComingLater title="Give a quick quiz">One line on what it will do.</ComingLater> */
import s from './ComingLater.module.css';

export default function ComingLater({ title, children, className }: { title: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={s.box + (className ? ' ' + className : '')} aria-disabled="true" title="Coming later: not part of the first test season">
      <span className={s.tag}>COMING LATER</span>
      <h4>{title}</h4>
      {children}
    </div>
  );
}
