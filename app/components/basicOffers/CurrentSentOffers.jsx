import React from "react";
import {
  ArrowPathIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

export default function CurrentSentOffers({ basicOffers }) {
  if (basicOffers.length < 1) {
    return null;
  }

  return (
    <div className="bg-gray-800 flex flex-col shadow sm:rounded-lg my-4 py-4">
      <div className="mt-4 mx-4 space-y-6">
        <h1 className="text-xl text-white">Your Previously Sent Offers</h1>
        <h1>{JSON.stringify(basicOffers)}</h1>
        {basicOffers.map((offer) => (
          <div key={offer.id}>
            {offer.status === "accepted" ? (
              <div className="rounded-md bg-green-600 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <CheckCircleIcon
                      className="h-5 w-5 text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-bold text-white">Accepted</h3>
                    <div className="mt-2 text-sm text-white">
                      <p>{offer.commissionOfferPercentage}% commission</p>
                    </div>
                    <div className="mt-2 text-sm text-white">
                      <div className="mt-2 text-sm text-white">
                        {" "}
                        <p>{offer.message}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-md bg-blue-600 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <ArrowPathIcon
                      className="h-5 w-5 text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-bold text-white">
                      Offer Pending Acceptance
                    </h3>
                    <div className="mt-2 text-sm text-white">
                      <p>{offer.commissionOfferPercentage}% commission</p>
                    </div>
                    <div className="mt-2 text-sm text-white">
                      <div className="mt-2 text-sm text-white">
                        {" "}
                        <p>{offer.message}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
