import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import ViewDisplay from "./TicketView";

export default async function Tickets({ params }) {
  const res = await checkPermissions("ticket", "read");

  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"ticket"} action={"view"} />;
  }

  return <ViewDisplay params={params} />;
}
