import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import UserView from "./UserView";

export default async function ViewUser({ params }) {
  const res = await checkPermissions("superAdmin", "dashboard");
  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"user"} action={"view"} />;
  }

  return <UserView params={params} />;
}
