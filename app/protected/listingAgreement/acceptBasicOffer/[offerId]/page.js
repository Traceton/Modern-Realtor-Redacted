import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import AcceptBasicOffer from "./AcceptBasicOffer";

export default async function BasicOffer({ params }) {
  // change to accept/edit permission
  const res = await checkPermissions("basicOffer", "read");

  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"basic offer"} action={"view"} />;
  }

  return <AcceptBasicOffer session={res.session} params={params} />;
}
