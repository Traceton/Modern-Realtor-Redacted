"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import LoadingPage from "@/app/components/auth/LoadingPage";
import JustLaunchedInfoComponentForAgents from "@/app/components/other/JustLaunchedInfoComponentForAgents";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/20/solid";

export default function AcceptedOffers() {
  const session = useSession({ required: true });
  const [basicOffers, setBasicOffers] = useState([]);
  const [contactChanged, setContactChanged] = useState(false);

  const setContacted = async (basicOfferId, trueOrFalse) => {
    const res = await fetch(
      `/api/protected/basicOffers/setContacted/${basicOfferId}`,
      {
        body: JSON.stringify({ agentContacted: trueOrFalse }),
        method: "PATCH",
        headers: {
          "User-Agent": "*",
          Accept: "application/json; charset=UTF-8",
        },
      }
    );
    if (res.ok) {
      setContactChanged(!contactChanged);
    }
  };

  useEffect(() => {
    const getBasicOffers = async () => {
      const res = await fetch(
        `/api/protected/basicOffers/acceptedBasicOffers/${session.data.user.id}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      console.log(res);
      if (res.ok) {
        const basicOffersArray = await res.json();
        setBasicOffers(basicOffersArray.basicOffers);
      }
    };

    getBasicOffers();
  }, [session, contactChanged]);

  if (!session || !basicOffers) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900 py-10 min-h-screen">
      <h1 className="text-center text-2xl font-bold tracking-tight text-white sm:text-4xl">
        Your Accepted Offers.
      </h1>

      {basicOffers.length === 0 && (
        <div className="mx-4 mt-8 sm:mx-8">
          <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
            <div className="p-8 text-center">
              <p className="text-gray-400">No accepted offers yet.</p>
            </div>
          </div>
        </div>
      )}

      {basicOffers.length > 0 && (
        <div className="mx-4 mt-8 sm:m-8 overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
          {/* Mobile Card View */}
          <div className="block lg:hidden">
            <div className="p-4 space-y-4">
              {basicOffers.map((basicOffer) => (
                <div
                  key={basicOffer.id}
                  className="bg-green-500/10 border-l-4 border-green-500 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-white">
                          {basicOffer.buyOrSell === "Buying"
                            ? "Buying"
                            : "Selling"}
                        </span>
                      </div>
                      <h3 className="text-sm font-medium text-white">
                        {basicOffer.buyOrSell === "Buying"
                          ? `${
                              basicOffer.buyerInfo.user.firstName
                            } ${basicOffer.buyerInfo.user.lastName
                              .substring(0, 1)
                              .toUpperCase()}`
                          : `${
                              basicOffer.address.user.firstName
                            } ${basicOffer.address.user.lastName
                              .substring(0, 1)
                              .toUpperCase()}`}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">
                        {basicOffer.buyOrSell === "Buying"
                          ? `${basicOffer.buyerInfo.destinationCityAsWrittenByUser}, ${basicOffer.buyerInfo.destinationCity.state.name}`
                          : `${basicOffer.address.street}, ${basicOffer.address.city.name}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-green-400">
                        {basicOffer.commissionOfferFlatFee
                          ? `$${basicOffer.commissionOfferFlatFee}`
                          : `${basicOffer.commissionOfferPercentage}%`}
                      </div>
                      <div className="text-xs text-gray-400">Commission</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                    <div>
                      <span className="text-gray-400">Timeline:</span>
                      <p className="text-gray-300">
                        {basicOffer.buyOrSell === "Buying"
                          ? basicOffer.buyerInfo.timeline
                          : basicOffer.address.timeline}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-400">
                        {basicOffer.buyOrSell === "Buying"
                          ? "Budget:"
                          : "Asking Price:"}
                      </span>
                      <p className="text-gray-300">
                        {basicOffer.buyOrSell === "Buying"
                          ? `${
                              basicOffer.buyerInfo.budget?.toLocaleString() ||
                              "Not specified"
                            }`
                          : basicOffer.address.preferredAskingPrice
                          ? `$${basicOffer.address.preferredAskingPrice.toLocaleString()}`
                          : "Not specified"}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-600">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400">Contacted:</span>
                      <button
                        onClick={() =>
                          setContacted(
                            basicOffer.id,
                            !basicOffer.agentContacted
                          )
                        }
                        className={`inline-flex items-center gap-x-1.5 px-3 py-1.5 text-xs font-medium rounded-full border transition-all duration-200 ${
                          basicOffer.agentContacted
                            ? "bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30"
                            : "bg-gray-500/20 text-gray-400 border-gray-500/30 hover:bg-gray-500/30"
                        }`}
                      >
                        {basicOffer.agentContacted ? (
                          <>
                            <CheckCircleIcon className="h-3 w-3" />
                            Yes
                          </>
                        ) : (
                          <>
                            <XCircleIcon className="h-3 w-3" />
                            No
                          </>
                        )}
                      </button>
                    </div>
                    <div className="text-right">
                      <Link
                        href={
                          basicOffer.buyOrSell === "Buying"
                            ? `/protected/agent/buyers/buyerInfo/${basicOffer.buyerInfo.id}`
                            : `/protected/addressDetails/${basicOffer.address.id}`
                        }
                        className="text-green-400 hover:text-green-300 font-medium text-sm"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Table View */}
          <div className="hidden lg:block">
            <table className="w-full whitespace-nowrap text-left">
              <colgroup>
                <col className="w-1/12" />
                <col className="w-2/12" />
                <col className="w-1/12" />
                <col className="w-3/12" />
                <col className="w-2/12" />
                <col className="w-2/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
              </colgroup>
              <thead className="border-b border-gray-600 text-sm leading-6 text-white">
                <tr>
                  <th
                    scope="col"
                    className="py-4 px-4 font-semibold sm:pl-6 lg:pl-8"
                  >
                    Type
                  </th>
                  <th scope="col" className="px-4 pr-8 py-4 font-semibold">
                    Client Name
                  </th>
                  <th scope="col" className="px-4 pr-8 py-4 font-semibold">
                    Commission
                  </th>
                  <th scope="col" className="px-4 pr-8 py-4 font-semibold">
                    Address / Destination
                  </th>
                  <th scope="col" className="px-4 pr-8 py-4 font-semibold">
                    Timeline
                  </th>
                  <th scope="col" className="px-4 pr-8 py-4 font-semibold">
                    Budget / Asking Price
                  </th>
                  <th scope="col" className="px-4 pr-8 py-4 font-semibold">
                    Contacted
                  </th>
                  <th scope="col" className="px-4 pr-8 py-4 font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-600">
                {basicOffers.map((basicOffer) => (
                  <tr
                    key={basicOffer.id}
                    className="bg-green-500/10 border-l-4 border-green-500"
                  >
                    <td className="py-4 px-4 sm:pl-6 lg:pl-8">
                      <div className="flex items-center gap-x-2">
                        <span className="text-sm font-medium text-white">
                          {basicOffer.buyOrSell === "Buying"
                            ? "Buying"
                            : "Selling"}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:pr-8">
                      <div className="text-sm leading-6 text-white">
                        {basicOffer.buyOrSell === "Buying"
                          ? `${
                              basicOffer.buyerInfo.user.firstName
                            } ${basicOffer.buyerInfo.user.lastName
                              .substring(0, 1)
                              .toUpperCase()}`
                          : `${
                              basicOffer.address.user.firstName
                            } ${basicOffer.address.user.lastName
                              .substring(0, 1)
                              .toUpperCase()}`}
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:pr-8">
                      <div className="text-sm leading-6 text-green-400 font-medium">
                        {basicOffer.commissionOfferFlatFee
                          ? `$${basicOffer.commissionOfferFlatFee.toLocaleString()}`
                          : `${basicOffer.commissionOfferPercentage}%`}
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:pr-8">
                      <div className="text-sm leading-6 text-gray-300">
                        {basicOffer.buyOrSell === "Buying"
                          ? `${basicOffer.buyerInfo.destinationCityAsWrittenByUser}, ${basicOffer.buyerInfo.destinationCity.state.name}`
                          : `${basicOffer.address.street}, ${basicOffer.address.city.name}`}
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:pr-8">
                      <div className="text-sm leading-6 text-gray-400">
                        {basicOffer.buyOrSell === "Buying"
                          ? basicOffer.buyerInfo.timeline
                          : basicOffer.address.timeline}
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:pr-8">
                      <div className="text-sm leading-6 text-gray-400">
                        {basicOffer.buyOrSell === "Buying"
                          ? `${
                              basicOffer.buyerInfo.budget?.toLocaleString() ||
                              "Not specified"
                            }`
                          : basicOffer.address.preferredAskingPrice
                          ? `$${basicOffer.address.preferredAskingPrice.toLocaleString()}`
                          : "Not specified"}
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:pr-8">
                      <button
                        onClick={() =>
                          setContacted(
                            basicOffer.id,
                            !basicOffer.agentContacted
                          )
                        }
                        className={`inline-flex items-center gap-x-1.5 px-3 py-1.5 text-xs font-medium rounded-full border transition-all duration-200 ${
                          basicOffer.agentContacted
                            ? "bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30"
                            : "bg-gray-500/20 text-gray-400 border-gray-500/30 hover:bg-gray-500/30"
                        }`}
                      >
                        {basicOffer.agentContacted ? (
                          <>
                            <CheckCircleIcon className="h-3 w-3" />
                            Yes
                          </>
                        ) : (
                          <>
                            <XCircleIcon className="h-3 w-3" />
                            No
                          </>
                        )}
                      </button>
                    </td>
                    <td className="py-4 px-4 sm:pr-6">
                      <Link
                        href={
                          basicOffer.buyOrSell === "Buying"
                            ? `/protected/agent/buyers/buyerInfo/${basicOffer.buyerInfo.id}`
                            : `/protected/addressDetails/${basicOffer.address.id}`
                        }
                        className="text-green-400 hover:text-green-300 font-medium"
                      >
                        View Details →
                        <span className="sr-only">
                          ,{" "}
                          {basicOffer.buyOrSell === "Buying"
                            ? `${basicOffer.buyerInfo.user.firstName} ${basicOffer.buyerInfo.user.lastName}`
                            : `${basicOffer.address.user.firstName} ${basicOffer.address.user.lastName}`}
                        </span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
