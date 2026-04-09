import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import Preview from "./Preview";

export default async function agentHome({ params }) {
  const res = await checkPermissions("agentDashboard", "main");

  if (
    res.is_allowed === false ||
    !res.is_allowed ||
    res.session.user.id !== parseInt(params.userId)
  ) {
    return <NotPermittedPage model={"agent"} action={"sign in as an"} />;
  }

  return (
    <div>
      <Preview session={res.session} params={params} />
    </div>
  );
}
