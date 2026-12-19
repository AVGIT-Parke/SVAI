import Panel from '@/components/Panel';
import TeacherPassword from '@/components/teacher/TeacherPassword';
/* T40b Generate Your Password (own page, 12-18) */
export default function Page() {
  return (
    <Panel id="teach-40b" inner="ccontact clogin sub">
      <div className="clogos">
        <img className="cbadge" src="/img/badge.webp" alt="Silicon Valley AI veena logo" />
        <img className="cbanner" src="/img/banner.webp" alt="Silicon Valley AI" />
      </div>
      <h2>Generate your <em>password</em></h2>
      <TeacherPassword />
    </Panel>
  );
}
