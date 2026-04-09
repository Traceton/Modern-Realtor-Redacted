import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import CreateFields from "./CreateFields";

export default async function CreateTicket() {
  const res = await checkPermissions("ticket", "create");

  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"ticket"} action={"create"} />;
  }

  return <CreateFields />;
}
