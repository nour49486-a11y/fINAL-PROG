import LeftLogin from "../compounent/LeftLogin";
import LoginCon from "../compounent/LoginCon";
export default function () {
  return (
    <div className="h-dvh w-full overflow-hidden font-bold">
      <div className="flex h-full w-full overflow-hidden">
        <LeftLogin />
        <LoginCon/>
      </div>
    </div>
  );
}
