import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import MainList from "./MainList";
import { checkPermissions } from "@/app/helpers/checkPermissions";

export default async function Tickets() {
  const res = await checkPermissions("ticket", "main");

  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"ticket"} action={"view"} />;
  }

  return <MainList />;
}
