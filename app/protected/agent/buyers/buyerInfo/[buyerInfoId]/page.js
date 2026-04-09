import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import BuyerInfo from "./BuyerInfo";

export default async function agentHome({ params }) {
  const res = await checkPermissions("agentDashboard", "main");

  if (res.is_allowed === false || !res.is_allowed) {
    // doesn't really work here
    return <NotPermittedPage model={"agent"} action={"sign in as an"} />;
  }

  //   return the page here instead
  return (
    <div>
      <BuyerInfo session={res.session} buyerInfoId={params.buyerInfoId} />
    </div>
  );
}
