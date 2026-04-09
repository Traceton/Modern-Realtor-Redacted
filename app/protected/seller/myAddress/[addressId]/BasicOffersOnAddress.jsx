import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";
import {
  CheckCircleIcon,
  UserIcon,
  ArrowDownIcon,
} from "@heroicons/react/20/solid";
import Link from "next/link";
import React, { useEffect, useState } from "react";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function BasicOffersOnAddress({ session, addressId }) {
  const [basicOffers, setBasicOffers] = useState([]);

  useEffect(() => {
    const getBasicOffersForAddresses = async () => {
      const res = await fetch(
        // this needs to search for buyer offers also
        `/api/protected/basicOffers/basicOfferByAddress/${addressId}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const basicOffersResponse = await res.json();

        // Show all offers in chronological order (oldest first, newest/accepted last)
        const sortedOffers = (basicOffersResponse.basicOffer || []).sort(
          (a, b) => {
            return new Date(a.createdAt) - new Date(b.createdAt);
          }
        );

        setBasicOffers(sortedOffers);
      }
    };

    getBasicOffersForAddresses();
  }, [addressId]);

  // Avatar component with fallback
  const Avatar = ({ src, alt, className }) => {
    const [imageError, setImageError] = useState(false);

    if (!src || imageError) {
      return (
        <div
          className={`${className} bg-gray-600 flex items-center justify-center`}
        >
          <UserIcon className="h-2/3 w-2/3 text-gray-400" />
        </div>
      );
    }

    return (
      <img
        src={src}
        alt={alt}
        className={className}
        onError={() => setImageError(true)}
      />
    );
  };

  if (basicOffers.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="rounded-2xl bg-gray-700/30 border border-gray-600/50 p-8">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={0.5}
            stroke="currentColor"
            className="w-16 h-16 text-gray-400 mx-auto mb-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819"
            />
          </svg>
          <h3 className="text-lg font-medium text-white mb-2">No Offers Yet</h3>
          <p className="text-gray-400">
            Your offers from agents will appear here when they start submitting
            proposals.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Property Offers
        </h2>
        {basicOffers.length > 1 && (
          <div className="flex items-center text-xs text-gray-400">
            <span>Chronological order</span>
            <ArrowDownIcon className="h-4 w-4 ml-1" />
          </div>
        )}
      </div>

      <div className="relative space-y-4">
        {/* Timeline line */}
        {basicOffers.length > 1 && (
          <div className="absolute left-5 top-12 bottom-12 w-0.5 bg-gray-600" />
        )}

        {basicOffers.map((basicOffer, index) => {
          const isAccepted =
            basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED;
          const isFirst = index === 0;
          const isLast = index === basicOffers.length - 1;

          return (
            <div key={basicOffer.id} className="relative">
              {/* Timeline marker */}
              {basicOffers.length > 1 && (
                <div className="absolute left-5 top-6 -translate-x-1/2 z-10">
                  <div
                    className={classNames(
                      isAccepted
                        ? "bg-green-500 border-green-400"
                        : "bg-gray-600 border-gray-500",
                      "w-3 h-3 rounded-full border-2"
                    )}
                  />
                </div>
              )}

              {/* Arrow indicator between offers */}
              {!isLast && basicOffers.length > 1 && (
                <div className="absolute left-5 top-16 -translate-x-1/2 z-10">
                  <ArrowDownIcon className="h-4 w-4 text-gray-500" />
                </div>
              )}

              <Link
                href={`/protected/agentProfile/${basicOffer.agent.id}`}
                className="block"
              >
                <div
                  className={classNames(
                    basicOffers.length > 1 ? "ml-12" : "",
                    isAccepted
                      ? "bg-green-800/30 border-green-600/50 hover:bg-green-800/40"
                      : "bg-gray-700/30 border-gray-600/50 hover:bg-gray-700/40",
                    "rounded-xl border p-6 transition-colors duration-200"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      {isAccepted ? (
                        <CheckCircleIcon className="h-10 w-10 text-green-400" />
                      ) : (
                        <Avatar
                          src={basicOffer.agent.tempProfilePicUrl}
                          alt={`${basicOffer.agent.firstName} ${basicOffer.agent.lastName}`}
                          className="h-10 w-10 rounded-full object-cover ring-2 ring-gray-600"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-white">
                          {isFirst && basicOffers.length > 1 && "Initial "}
                          {isAccepted ? "Accepted Offer" : "Offer"}
                          {isLast &&
                            !isAccepted &&
                            basicOffers.length > 1 &&
                            " (Latest)"}
                        </h3>
                        {isAccepted && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-600/20 text-green-300 border border-green-600/30">
                            Accepted
                          </span>
                        )}
                      </div>

                      <div className="space-y-1">
                        <p className="text-sm text-gray-300">
                          Agent: {basicOffer.agent.firstName}{" "}
                          {basicOffer.agent.lastName}
                        </p>

                        <p className="text-xs text-gray-400">
                          Created by:{" "}
                          {basicOffer.createdBy === "seller" ? "You" : "Agent"}
                        </p>

                        <div className="flex items-center gap-4">
                          <p className="text-sm font-medium text-white">
                            {basicOffer.commissionOfferPercentage}% commission
                          </p>
                        </div>

                        {basicOffer.message && (
                          <p className="text-sm text-gray-400 mt-2 italic">
                            &quot;{basicOffer.message}&quot;
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
