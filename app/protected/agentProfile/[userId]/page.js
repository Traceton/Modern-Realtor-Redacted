import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import AgentProfile from "./AgentProfile";

export default async function AgentProfilePage({ params }) {
  const res = await checkPermissions("basicOffer", "read");

  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"basic offer"} action={"view"} />;
  }

  return <AgentProfile session={res.session} params={params} />;
}
