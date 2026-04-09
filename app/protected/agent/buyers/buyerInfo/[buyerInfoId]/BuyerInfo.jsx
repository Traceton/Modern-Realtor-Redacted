"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useEffect, useState } from "react";
import Link from "next/link";
import BasicOffersList from "@/app/protected/basicOffers/BasicOffersList";
import { PlusIcon, ArrowDownIcon } from "@heroicons/react/20/solid";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function BuyerInfo({ session, buyerInfoId }) {
  const [buyerInfo, setBuyerInfo] = useState();
  const [buyer, setBuyer] = useState();
  const [basicOffers, setBasicOffers] = useState([]);
  const [contactInfo, setContactInfo] = useState();

  useEffect(() => {
    const getBuyerInfo = async () => {
      const res = await fetch(`/api/protected/buyerInfo/${buyerInfoId}`, {
        method: "GET",
        headers: {
          "User-Agent": "*",
          Accept: "application/json; charset=UTF-8",
        },
      });
      if (res.ok) {
        const buyerInfoResponse = await res.json();

        setBuyerInfo(buyerInfoResponse.buyerInfo);
        setBuyer(buyerInfoResponse.buyerInfo.user);
      }
    };

    const getBasicOffers = async () => {
      const res = await fetch(
        `/api/protected/basicOffers/basicOfferByAgentAndBuyerInfo/${session.user.id}/${buyerInfoId}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const basicOfferResponse = await res.json();
        // Sort offers chronologically (oldest first)
        const sortedOffers =
          basicOfferResponse.basicOffer?.sort(
            (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
          ) || [];
        setBasicOffers(sortedOffers);
      }
    };

    getBuyerInfo();
    getBasicOffers();
  }, [session, buyerInfoId]);

  if (!session || !buyerInfo || !buyer) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900 py-10 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Buyer Information
          </h1>
          <p className="mt-2 text-lg text-gray-300">
            {buyer.firstName} {buyer.lastName} -{" "}
            {buyerInfo.destinationCityAsWrittenByUser},{" "}
            {buyerInfo.destinationState.name}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Offers */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
              {basicOffers.length > 0 ? (
                <>
                  <div className="p-6 pb-2">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-2xl font-bold text-white">Offers</h2>
                      <div className="flex items-center text-sm text-gray-400">
                        <span>Oldest to newest</span>
                        <ArrowDownIcon className="h-4 w-4 ml-1" />
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <BasicOffersList
                      setContactInfo={setContactInfo}
                      session={session}
                      basicOffers={basicOffers}
                    />
                  </div>
                </>
              ) : (
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Make an Offer
                  </h2>
                  <Link
                    href={`/protected/basicOffers/create/buying/createAsAgent/${buyerInfoId}`}
                    className="relative block w-full rounded-xl border-2 border-dashed border-gray-600/50 p-12 text-center hover:border-gray-500/50 transition-all duration-200 group"
                  >
                    <div className="flex flex-col items-center justify-center space-y-4">
                      <div className="rounded-full bg-gray-700/50 p-4 group-hover:bg-gray-600/50 transition-colors duration-200">
                        <PlusIcon className="h-8 w-8 text-gray-400 group-hover:text-gray-300" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white group-hover:text-gray-100">
                          Make an offer
                        </h3>
                        <p className="mt-1 text-sm text-gray-400 group-hover:text-gray-300">
                          Start a new offer negotiation with this buyer
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Buyer Details */}
          <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-white mb-6">
                Buyer Details
              </h2>

              <div className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Personal Information
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Buyer&apos;s Full Name
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyer.firstName} {buyer.lastName}
                      </dd>
                    </div>

                    {contactInfo && (
                      <>
                        <div className="grid grid-cols-3 gap-4">
                          <dt className="text-sm font-medium text-gray-300">
                            Buyer&apos;s Email
                          </dt>
                          <dd className="text-sm text-white col-span-2">
                            {contactInfo.contactEmail}
                          </dd>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <dt className="text-sm font-medium text-gray-300">
                            Buyer&apos;s Phone
                          </dt>
                          <dd className="text-sm text-white col-span-2">
                            {contactInfo.contactPhone}
                          </dd>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Purchase Details */}
                <div className="border-t border-gray-700 pt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Purchase Details
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Timeline
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.timeline}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Destination City
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.destinationCityAsWrittenByUser}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Destination State
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.destinationState.name}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Pre-approved
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.preApproved}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Estimated Budget
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.budget}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Investor
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.investor}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        First Time Home Buyer
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.sellingStatus}
                      </dd>
                    </div>
                  </div>
                </div>

                {/* Property Preferences */}
                <div className="border-t border-gray-700 pt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Property Preferences
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Bedrooms
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.bedroomsWanted}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Bathrooms
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.bathroomsWanted}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Square Feet
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.squareFeetWanted}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Property Type
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.propertyTypeWanted}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">HOA</dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.hoaWanted}
                      </dd>
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="border-t border-gray-700 pt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Additional Information
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Agent Expectations
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.homeDiscoveryExpectations}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Special Requirements
                      </dt>
                      <dd className="text-sm text-white col-span-2">
                        {buyerInfo.specialRequirements}
                      </dd>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
