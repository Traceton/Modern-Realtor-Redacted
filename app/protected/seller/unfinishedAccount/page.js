import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import FinishAccountSetup from "./FinishAccountSetup";

export default async function agentHome() {
  const res = await checkPermissions("agentDashboard", "main");

  // if (res.is_allowed === false || !res.is_allowed) {
  //   // doesn't really work here
  //   return <NotPermittedPage model={"agent"} action={"sign in as an"} />;
  // }

  if (!res.session || !res.session.data.user.roleId !== 3) {
    return <NotPermittedPage model={"agent"} action={"sign in as an"} />;
  }

  return (
    <div>
      <FinishAccountSetup session={res.session} />
    </div>
  );
}
