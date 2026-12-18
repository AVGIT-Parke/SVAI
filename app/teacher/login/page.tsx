import Panel from '@/components/Panel';
import TeacherLogin from '@/components/teacher/TeacherLogin';
/* TEACH-40 Teacher Log In: 40a log in, 40b first-time sign-up with the principal's code, 40c signed up. */
export default function Page() {
  return (
    <Panel id="teach-40" inner="ccontact clogin sub">
      <div className="clogos">
        <img className="cbadge" src="/img/badge.webp" alt="Silicon Valley AI veena logo" />
        <img className="cbanner" src="/img/banner.webp" alt="Silicon Valley AI" />
      </div>
      <h2>Teacher <em>log in</em></h2>
      <TeacherLogin />
    </Panel>
  );
}
