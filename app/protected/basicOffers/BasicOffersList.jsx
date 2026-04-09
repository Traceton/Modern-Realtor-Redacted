import LoadingPage from "@/app/components/auth/LoadingPage";
import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";
import { CheckCircleIcon, UserIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import RequestBasicOffer from "../seller/requestOffer/[agentId]/RequestBasicOffer";
import { useEffect } from "react";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function BasicOffersList({
  setContactInfo,
  basicOffers,
  session,
}) {
  useEffect(() => {
    let updateContactInfo = async () => {
      basicOffers.map(async (basicOffer) => {
        // need to check if offer is address or buyerInfo
        if (basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED) {
          if (basicOffer.address) {
            setContactInfo({
              contactFirstName: basicOffer.address.user.firstName,
              contactLastName: basicOffer.address.user.lastName,
              contactEmail: basicOffer.address.user.email,
              contactPhone: basicOffer.address.user.phoneNumber,
            });
          } else {
            setContactInfo({
              contactFirstName: basicOffer.buyerInfo.user.firstName,
              contactLastName: basicOffer.buyerInfo.user.lastName,
              contactEmail: basicOffer.buyerInfo.user.email,
              contactPhone: basicOffer.buyerInfo.user.phoneNumber,
            });
          }
        }
      });
    };

    updateContactInfo();
  }, [basicOffers, setContactInfo]);

  if (!session) {
    return <LoadingPage />;
  }

  if (basicOffers.length === 0) {
    return (
      <RequestBasicOffer
        agentId={agentId}
        session={session}
        setRequestOffer={setRequestOffer}
      />
    );
  }

  return (
    <div className="space-y-4">
      {basicOffers
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
        .map((basicOffer, basicOfferIdx) => (
          <Link
            key={basicOffer.id}
            href={`/protected/basicOffers/counterOffer/asAgent/${basicOffer.id}`}
            className="block"
          >
            <div
              className={`
                backdrop-blur-sm bg-gray-700/30 rounded-lg border p-4 
                transition-all duration-200 hover:bg-gray-700/50 hover:border-gray-600/50 cursor-pointer
                ${
                  basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED
                    ? "border-green-500/50 shadow-green-500/20 shadow-lg"
                    : "border-gray-600/50 hover:shadow-lg"
                }
              `}
            >
              <div className="flex items-start space-x-3">
                {/* Status Icon */}
                <div className="flex-shrink-0 mt-1">
                  {basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED ? (
                    <CheckCircleIcon className="h-8 w-8 text-green-500" />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-blue-500/20 border-2 border-blue-500/50 flex items-center justify-center">
                      <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                    </div>
                  )}
                </div>

                {/* Offer Content */}
                <div className="flex-grow min-w-0">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                    <div className="flex-grow">
                      {/* Status and Creator */}
                      <div className="mb-2">
                        {basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED ? (
                          <div className="flex items-center space-x-2">
                            <span className="text-xl font-semibold text-green-400">
                              Accepted Offer
                            </span>
                            <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded-full">
                              Active
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-medium text-white">
                              {basicOffer.createdBy === "seller" &&
                                "Created by Seller"}
                              {basicOffer.createdBy === "buyer" &&
                                "Created by Buyer"}
                              {basicOffer.createdBy === "agent" &&
                                "Created by You"}
                            </span>
                            <span className="px-2 py-1 text-xs font-medium bg-blue-500/20 text-blue-400 rounded-full">
                              Pending
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Commission Info */}
                      <div className="mb-3">
                        {basicOffer.commissionOfferFlatFee ? (
                          <p className="text-sm font-medium text-gray-300">
                            <span className="text-lg font-bold text-green-400">
                              $
                              {basicOffer.commissionOfferFlatFee.toLocaleString()}
                            </span>
                            <span className="text-gray-400 ml-2">Flat Fee</span>
                          </p>
                        ) : (
                          <p className="text-sm font-medium text-gray-300">
                            <span className="text-lg font-bold text-green-400">
                              {basicOffer.commissionOfferPercentage}%
                            </span>
                            <span className="text-gray-400 ml-2">
                              Commission
                            </span>
                          </p>
                        )}
                      </div>

                      {/* Message */}
                      {basicOffer.message && (
                        <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
                          <p className="text-sm text-gray-300 leading-relaxed">
                            {basicOffer.message}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Timestamp */}
                    <div className="flex-shrink-0">
                      <time
                        dateTime={basicOffer.dateTime}
                        className="text-xs text-gray-400 font-medium"
                      >
                        {new Date(
                          basicOffer.createdAt || basicOffer.dateTime
                        ).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </time>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
    </div>
  );
}
