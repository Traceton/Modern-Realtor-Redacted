import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import MainList from "./MainList";
import { checkPermissions } from "@/app/helpers/checkPermissions";

export default async function Permissions() {
  const res = await checkPermissions("superAdmin", "dashboard");

  if (res.is_allowed === false || !res.is_allowed) {
    return (
      <>
        <NotPermittedPage model={"permission"} action={"view"} />
        <h1>{JSON.stringify(res)}</h1>
      </>
    );
  }

  return <MainList />;
}
