import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import BasicOfferView from "./BasicOfferView";

export default async function BasicOffer({ params }) {
  const res = await checkPermissions("basicOffer", "read");

  if (res.is_allowed === false || !res.is_allowed) {
    return <NotPermittedPage model={"basic offer"} action={"view"} />;
  }

  return <BasicOfferView session={res.session} offerId={params.offerId} />;
}
