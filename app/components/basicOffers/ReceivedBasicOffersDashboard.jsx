"use client";
import { useEffect, useState } from "react";
import LoadingPage from "../auth/LoadingPage";
import Link from "next/link";
// sellers view this
export default function ReceivedBasicOffersDashboard({ session }) {
  const [basicOffersResponse, setBasicOffersResponse] = useState();
  const [addressResponse, setAddressResponse] = useState();

  useEffect(() => {
    const getAddressAndBasicOffer = async () => {
      let addressResponseFromFetch;

      const res1 = await fetch(
        // need address:read permission
        `/api/protected/addresses/addressBySeller/${session.data.user.id}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res1.ok) {
        const address = await res1.json();
        addressResponseFromFetch = address;
        setAddressResponse(address);
      }

      if (!addressResponseFromFetch) {
        return;
      }
      const res2 = await fetch(
        // only getting basicOffers for a single address here. We might want to make this work for multiple in the future.
        `/api/protected/basicOffers/basicOfferByAddress/${addressResponseFromFetch.address[0].id}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res2.ok) {
        const basicOffers = await res2.json();
        setBasicOffersResponse(basicOffers);
      }
    };

    getAddressAndBasicOffer();
  }, [session]);

  if (!basicOffersResponse) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900  h-screen divide-y divide-gray-800 px-24">
      <h1 className=" p-4 pt-24 text-2xl">Basic Offers</h1>
      <ul role="list">
        {basicOffersResponse.basicOffer.map((offer) => (
          <li key={offer.id} className="flex justify-between gap-x-6 py-5">
            <div className="flex min-w-0 gap-x-4">
              <img
                className="h-12 w-12 flex-none rounded-full bg-gray-800"
                src={offer.user.tempProfilePicUrl}
                alt=""
              />
              <div className="min-w-0 flex-auto">
                <p className="text-sm font-semibold leading-6 text-white">
                  {offer.user.firstName} {offer.user.lastName}
                </p>
                <p className="mt-1 truncate text-xs leading-5 text-gray-400">
                  {offer.user.email}
                </p>
              </div>
            </div>
            <div className="hidden shrink-0 sm:flex sm:flex-col sm:items-end">
              <p className="text-sm leading-6 text-white">
                {offer.commissionOfferPercentage}% commission
              </p>
              <p className="text-sm leading-6 text-white">{offer.message}</p>
            </div>

            <button
              type="button"
              className="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              <Link
                href={`/protected/agentProfile/${offer.user.id}`}
                className="text-sm font-light leading-6 text-white"
              >
                View Offer
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
