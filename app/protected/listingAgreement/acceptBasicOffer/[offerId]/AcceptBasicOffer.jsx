"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useEffect, useState } from "react";
import ListingAgreementDocument from "../../../../components/basicOffers/ListingAgreementDocument";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function AcceptBasicOffer({ session, params }) {
  const [basicOffer, setBasicOffer] = useState();
  const [agent, setAgent] = useState();
  const [address, setAddress] = useState();

  useEffect(() => {
    const getAddressAndBasicOffer = async () => {
      const res2 = await fetch(
        // this should be using params to get the basic offer selected
        `/api/protected/basicOffers/${params.offerId}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res2.ok) {
        const basicOfferAndAddressAndAgent = await res2.json();

        setBasicOffer(basicOfferAndAddressAndAgent.basicOffer);
        setAgent(basicOfferAndAddressAndAgent.basicOffer.user);
        setAddress(basicOfferAndAddressAndAgent.basicOffer.address);
      }
    };

    getAddressAndBasicOffer();
  }, [session, params.offerId]);

  if (!session || !basicOffer || !agent || !address) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900 h-screen">
      <div className="p-8 m-8">
        <div className="p-8 m-8 px-4 sm:px-0">
          <h3 className="text-base font-semibold leading-7 text-white">
            Offer Information
          </h3>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-400">
            Some details of the offer you are about to accept.
          </p>
        </div>
        <div className="mt-6 border-t border-white/10">
          <dl className="divide-y divide-white/10">
            <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-white">
                Agent full name
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-400 sm:col-span-2 sm:mt-0">
                {agent.firstName} {agent.lastName}
              </dd>
            </div>
            <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-white">
                Agent contact information
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-400 sm:col-span-2 sm:mt-0">
                {agent.email}, {agent.phoneNumber}
              </dd>
            </div>
            <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-white">
                Address
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-400 sm:col-span-2 sm:mt-0">
                {address.street}, {address.city}, {address.state}, {address.zip}
              </dd>
            </div>
            <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-white">
                Commission Percentage
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-400 sm:col-span-2 sm:mt-0">
                {basicOffer.commissionOfferPercentage}%
              </dd>
            </div>
            <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-white">
                Agent Message
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-400 sm:col-span-2 sm:mt-0">
                {basicOffer.message}
              </dd>
            </div>
            <ListingAgreementDocument
              documentType={"Link"}
              documentName={`Let's sell your home!`}
              documentLink={basicOffer.listingAgreementDocumentLink}
            />
          </dl>
        </div>
      </div>
    </div>
  );
}
