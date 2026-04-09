import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import EditFields from "./EditFields";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import { checkPermissions } from "@/app/helpers/checkPermissions";

export default async function EditPermission({ params }) {
  const session = await getServerSession(authOptions);
  const res = await checkPermissions("superAdmin", "dashboard");

  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"permission"} action={"edit"} />;
  }

  return <EditFields session={session} params={params} />;
}
