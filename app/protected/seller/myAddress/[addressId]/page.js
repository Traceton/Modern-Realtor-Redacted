import NotPermittedPage from "@/app/components/auth/NotPermittedPage";
import { checkPermissions } from "@/app/helpers/checkPermissions";
import MyAddressComponent from "./MyAddressComponent";

export default async function myAddress({ params }) {
  //   const res = await checkPermissions("waitlistContact", "main");

  //   if (res.is_allowed === false || !res.is_allowed) {
  //     return (
  //       <>
  //         <NotPermittedPage model={"waitlist contacts"} action={"view"} />
  //         <h1>{JSON.stringify(res)}</h1>
  //       </>
  //     );
  //   }
  // need to double check that we actually get this param
  return <MyAddressComponent addressId={params.addressId} />;
}
