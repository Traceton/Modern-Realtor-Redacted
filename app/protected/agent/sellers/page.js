import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import AgentSellersDashboard from "./AgentSellersDashboard";

export default async function agentHome() {
  const res = await checkPermissions("agentDashboard", "main");

  if (res.is_allowed === false || !res.is_allowed) {
    // doesn't really work here
    return <NotPermittedPage model={"agent"} action={"sign in as an"} />;
  }

  //   return the page here instead
  return (
    <div>
      <AgentSellersDashboard />
    </div>
  );
}
