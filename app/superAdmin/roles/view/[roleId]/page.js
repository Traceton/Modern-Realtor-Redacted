import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
// had a weird error that i commented this out, and uncommented and fixed the issue?
import { checkPermissions } from "@/app/helpers/checkPermissions";
import RoleView from "./RoleView";

export default async function Role({ params }) {
  const res = await checkPermissions("superAdmin", "dashboard");
  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"role"} action={"view"} />;
  }

  return <RoleView params={params} />;
}

// Note for later, Keep doing this for the other models/pages etcs
