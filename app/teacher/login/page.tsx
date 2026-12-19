import Panel from '@/components/Panel';
import TeacherLogin from '@/components/teacher/TeacherLogin';
/* T40 Teacher Log In (email + password). First time: T40b Generate Your Password (/teacher/password). */
export default function Page() {
  return (
    <Panel id="teach-40a" inner="ccontact clogin sub">
      <div className="clogos">
        <img className="cbadge" src="/img/badge.webp" alt="Silicon Valley AI veena logo" />
        <img className="cbanner" src="/img/banner.webp" alt="Silicon Valley AI" />
      </div>
      <h2>Teacher <em>log in</em></h2>
      <TeacherLogin />
    </Panel>
  );
}
