import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
// had a weird error that i commented this out, and uncommented and fixed the issue?
import { checkPermissions } from "@/app/helpers/checkPermissions";
import ViewDisplay from "./PermissionView";

export default async function ViewPermission({ params }) {
  const res = await checkPermissions("superAdmin", "dashboard");
  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"permission"} action={"view"} />;
  }

  return <ViewDisplay params={params} />;
}
