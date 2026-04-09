import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import CreateFields from "./CreateFields";

export default async function CreatePermission() {
  const res = await checkPermissions("superAdmin", "dashboard");

  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"permission"} action={"create"} />;
  }

  return <CreateFields />;
}
