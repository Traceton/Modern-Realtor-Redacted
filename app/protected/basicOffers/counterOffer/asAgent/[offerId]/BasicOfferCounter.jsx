import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { CheckCircleIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";

export default function BasicOfferCounter({ session, offerId }) {
  const router = useRouter();
  const [basicOffer, setBasicOffer] = useState(null);

  const sendOffer = async (event) => {
    event.preventDefault();
    let fetchUrl = "";
    if (basicOffer.address) {
      fetchUrl = `/api/protected/basicOffers/create/selling`;
    } else {
      fetchUrl = `/api/protected/basicOffers/create/buying`;
    }

    // this should only be basic offers sent from the agent that is logged in
    const res = await fetch(fetchUrl, {
      body: JSON.stringify({
        buyerInfoId: basicOffer.buyerInfo?.id || null,
        addressId: basicOffer.address?.id || null,
        buyerId: basicOffer.buyerInfo?.user.id || null,
        sellerId: basicOffer.address?.user.id || null,
        createdBy: "agent",
        agentId: session.data.user.id,
        message: event.target.message.value,
        commissionOfferPercentage:
          event.target.commissionOfferPercentage.value || null,
        commissionOfferFlatFee:
          event.target.commissionOfferFlatFee?.value || null,
        buyerAgreementDocumentLink:
          event.target.buyerAgreementDocumentLink?.value || null,
        listingAgreementDocumentLink:
          event.target.listingAgreementDocumentLink?.value || null,
      }),

      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "POST",
    });
    if (res.ok) {
      alert("Offer sent");
      router.back();
    }
  };

  useEffect(() => {
    let getBasicOffer = async () => {
      const res = await fetch(`/api/protected/basicOffers/${offerId}`, {
        headers: {
          "User-Agent": "*",
          "Content-Type": "application/json",
        },
        method: "GET",
      });
      const data = await res.json();
      setBasicOffer(data.basicOffer);
    };
    getBasicOffer();
  }, [offerId]);

  if (!basicOffer) {
    return <LoadingPage />;
  }

  if (basicOffer.createdBy === "seller") {
    return (
      <div className="bg-gray-900 py-10 min-h-screen">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Counter Offer - Seller Request
            </h1>
            <p className="mt-2 text-lg text-gray-300">
              Review and respond to the seller&apos;s offer
            </p>
          </div>

          <div className="space-y-8">
            {/* Original Offer Card */}
            <div
              className={`overflow-hidden rounded-2xl backdrop-blur-sm shadow-xl ${
                basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED
                  ? "bg-green-800/30 border border-green-500/50 shadow-green-500/20"
                  : "bg-gray-800/50 border border-gray-700/50"
              }`}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    Original Seller Offer
                  </h2>
                  {basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED && (
                    <div className="flex items-center space-x-2">
                      <CheckCircleIcon className="h-6 w-6 text-green-500" />
                      <span className="px-3 py-1 text-sm font-medium bg-green-500/20 text-green-400 rounded-full">
                        Accepted Offer
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-6 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 sm:pb-0 border-b border-gray-700/50 sm:border-b-0">
                    <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                      Created by
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      Homeowner: {basicOffer.address.user.firstName}{" "}
                      {basicOffer.address.user.lastName}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 sm:pb-0 border-b border-gray-700/50 sm:border-b-0">
                    <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                      Agent contact information
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      {basicOffer.agent.email}, {basicOffer.agent.phoneNumber}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 sm:pb-0 border-b border-gray-700/50 sm:border-b-0">
                    <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                      Address
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      {basicOffer.address.street},{" "}
                      {basicOffer.address.city.name},{" "}
                      {basicOffer.address.state.name}, {basicOffer.address.zip}
                    </dd>
                  </div>

                  {basicOffer.commissionOfferFlatFee ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 sm:pb-0 border-b border-gray-700/50 sm:border-b-0">
                      <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                        Commission Flat Fee
                      </dt>
                      <dd className="text-sm text-white sm:col-span-2">
                        ${basicOffer.commissionOfferFlatFee} flat fee
                      </dd>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 sm:pb-0 border-b border-gray-700/50 sm:border-b-0">
                      <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                        Commission Percentage
                      </dt>
                      <dd className="text-sm text-white sm:col-span-2">
                        {basicOffer.commissionOfferPercentage}%
                      </dd>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                      Message from seller
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      {basicOffer.message}
                    </dd>
                  </div>
                </div>
              </div>
            </div>

            {/* Counter Offer Form */}
            {basicOffer.status !== BASIC_OFFER_STATUSES.ACCEPTED && (
              <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Counter-offer
                  </h2>
                  <p className="text-gray-300 mb-6">
                    Be sure to double check all information before sending your
                    offer. We have a review process in place to ensure that all
                    offers are legitimate and not changed after being submitted.
                  </p>

                  <form onSubmit={sendOffer} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300 sm:pt-2">
                        Full Address
                      </dt>
                      <dd className="text-sm text-white sm:col-span-2 sm:pt-2">
                        {basicOffer.address.street},{" "}
                        {basicOffer.address.city.name},{" "}
                        {basicOffer.address.state.name} {basicOffer.address.zip}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-gray-300 sm:pt-2"
                      >
                        Message to Seller
                      </label>
                      <div className="sm:col-span-2">
                        <textarea
                          id="message"
                          name="message"
                          rows={3}
                          className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                        />
                        <p className="mt-2 text-sm text-gray-400">
                          This is your best chance to make a good impression.
                          Think of this as a cover letter for your offer.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label
                        htmlFor="listingAgreementDocumentLink"
                        className="text-sm font-medium text-gray-300 sm:pt-2"
                      >
                        Listing Agreement Document Link
                      </label>
                      <div className="sm:col-span-2">
                        <input
                          id="listingAgreementDocumentLink"
                          name="listingAgreementDocumentLink"
                          type="text"
                          className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                        />
                        <p className="mt-2 text-sm text-gray-400">
                          Having a link ready for them to view the buyer
                          agreement will increase the chances of them accepting
                          your offer quickly.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label
                        htmlFor="commissionOfferPercentage"
                        className="text-sm font-medium text-gray-300 sm:pt-2"
                      >
                        Commission Percentage
                      </label>
                      <div className="sm:col-span-2">
                        <input
                          id="commissionOfferPercentage"
                          name="commissionOfferPercentage"
                          type="number"
                          step=".01"
                          className="block w-full sm:w-1/2 rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                        />
                        <p className="mt-2 text-sm text-gray-400">
                          This should match the commission percentage in your
                          listing agreement.
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        type="submit"
                        className="rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } else if (basicOffer.createdBy == "buyer") {
    return (
      <div className="bg-gray-900 py-10 min-h-screen">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Counter Offer - Buyer Request
            </h1>
            <p className="mt-2 text-lg text-gray-300">
              Review and respond to the buyer&apos;s offer
            </p>
          </div>

          <div className="space-y-8">
            {/* Original Offer Card */}
            <div
              className={`overflow-hidden rounded-2xl backdrop-blur-sm shadow-xl ${
                basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED
                  ? "bg-green-800/30 border border-green-500/50 shadow-green-500/20"
                  : "bg-gray-800/50 border border-gray-700/50"
              }`}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    Original Buyer Offer
                  </h2>
                  {basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED && (
                    <div className="flex items-center space-x-2">
                      <CheckCircleIcon className="h-6 w-6 text-green-500" />
                      <span className="px-3 py-1 text-sm font-medium bg-green-500/20 text-green-400 rounded-full">
                        Accepted Offer
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-6 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 sm:pb-0 border-b border-gray-700/50 sm:border-b-0">
                    <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                      Created by
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      Buyer: {basicOffer.buyerInfo.user.firstName}{" "}
                      {basicOffer.buyerInfo.user.lastName}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 sm:pb-0 border-b border-gray-700/50 sm:border-b-0">
                    <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                      Agent contact information
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      {basicOffer.agent.email}, {basicOffer.agent.phoneNumber}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 sm:pb-0 border-b border-gray-700/50 sm:border-b-0">
                    <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                      Buyer destination area
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      {basicOffer.buyerInfo.destinationCityAsWrittenByUser},{" "}
                      {basicOffer.buyerInfo.destinationState.name}
                    </dd>
                  </div>

                  {basicOffer.commissionOfferFlatFee ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 sm:pb-0 border-b border-gray-700/50 sm:border-b-0">
                      <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                        Commission Flat Fee
                      </dt>
                      <dd className="text-sm text-white sm:col-span-2">
                        ${basicOffer.commissionOfferFlatFee} flat fee
                      </dd>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 sm:pb-0 border-b border-gray-700/50 sm:border-b-0">
                      <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                        Commission Percentage
                      </dt>
                      <dd className="text-sm text-white sm:col-span-2">
                        {basicOffer.commissionOfferPercentage}%
                      </dd>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-300 mb-1 sm:mb-0">
                      Message from buyer
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      {basicOffer.message}
                    </dd>
                  </div>
                </div>
              </div>
            </div>

            {/* Counter Offer Form */}
            {basicOffer.status !== BASIC_OFFER_STATUSES.ACCEPTED && (
              <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Counter-offer
                  </h2>
                  <p className="text-gray-300 mb-6">
                    Be sure to double check all information before sending your
                    offer. We have a review process in place to ensure that all
                    offers are legitimate and not changed after being submitted.
                  </p>

                  <form onSubmit={sendOffer} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-gray-300 sm:pt-2"
                      >
                        Message to Buyer
                      </label>
                      <div className="sm:col-span-2">
                        <textarea
                          id="message"
                          name="message"
                          rows={3}
                          className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label
                        htmlFor="buyerAgreementDocumentLink"
                        className="text-sm font-medium text-gray-300 sm:pt-2"
                      >
                        Buyer&apos;s Agreement Document Link
                      </label>
                      <div className="sm:col-span-2">
                        <input
                          id="buyerAgreementDocumentLink"
                          name="buyerAgreementDocumentLink"
                          type="text"
                          className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                        />
                        <p className="mt-2 text-sm text-gray-400">
                          Having a link ready for them to view the buyer&apos;s
                          agreement will increase the chances of them accepting
                          your offer quickly.
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-gray-700 pt-6">
                      <p className="text-lg font-semibold text-white mb-4">
                        Commission offer can be a percentage of the purchase
                        price or a flat fee.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label
                        htmlFor="commissionOfferPercentage"
                        className="text-sm font-medium text-gray-300 sm:pt-2"
                      >
                        Commission Percentage
                      </label>
                      <div className="sm:col-span-2">
                        <input
                          id="commissionOfferPercentage"
                          name="commissionOfferPercentage"
                          type="number"
                          step=".01"
                          className="block w-full sm:w-1/2 rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                        />
                        <p className="mt-2 text-sm text-gray-400">
                          This should match the commission percentage in your
                          buyer&apos;s agreement.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label
                        htmlFor="commissionOfferFlatFee"
                        className="text-sm font-medium text-gray-300 sm:pt-2"
                      >
                        Commission Flat Fee
                      </label>
                      <div className="sm:col-span-2">
                        <input
                          id="commissionOfferFlatFee"
                          name="commissionOfferFlatFee"
                          type="number"
                          step=".01"
                          className="block w-full sm:w-1/2 rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                        />
                        <p className="mt-2 text-sm text-gray-400">
                          Offer a flat fee instead.
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        type="submit"
                        className="rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className="bg-gray-900 py-10 min-h-screen">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Your Offer Information
            </h1>
            <p className="mt-2 text-lg text-gray-300">
              Review and manage your offer details
            </p>
          </div>

          <div className="space-y-8">
            {/* Offer Information Card */}
            <div
              className={`overflow-hidden rounded-2xl backdrop-blur-sm shadow-xl ${
                basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED
                  ? "bg-green-800/30 border border-green-500/50 shadow-green-500/20"
                  : "bg-gray-800/50 border border-gray-700/50"
              }`}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    Your Offer Information
                  </h2>
                  {basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED && (
                    <div className="flex items-center space-x-2">
                      <CheckCircleIcon className="h-6 w-6 text-green-500" />
                      <span className="px-3 py-1 text-sm font-medium bg-green-500/20 text-green-400 rounded-full">
                        Accepted Offer
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  {basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED && (
                    <>
                      {basicOffer.address ? (
                        <>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <dt className="text-sm font-medium text-gray-300">
                              Seller
                            </dt>
                            <dd className="text-sm text-white sm:col-span-2">
                              {basicOffer.address.user.firstName}{" "}
                              {basicOffer.address.user.lastName}
                            </dd>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <dt className="text-sm font-medium text-gray-300">
                              Seller Phone
                            </dt>
                            <dd className="text-sm text-white sm:col-span-2">
                              {basicOffer.address.user.phoneNumber}
                            </dd>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <dt className="text-sm font-medium text-gray-300">
                              Seller Email
                            </dt>
                            <dd className="text-sm text-white sm:col-span-2">
                              {basicOffer.address.user.email}
                            </dd>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <dt className="text-sm font-medium text-gray-300">
                              Buyer
                            </dt>
                            <dd className="text-sm text-white sm:col-span-2">
                              {basicOffer.buyerInfo.user.firstName}{" "}
                              {basicOffer.buyerInfo.user.lastName}
                            </dd>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <dt className="text-sm font-medium text-gray-300">
                              Buyer phone
                            </dt>
                            <dd className="text-sm text-white sm:col-span-2">
                              {basicOffer.buyerInfo.user.phoneNumber}
                            </dd>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <dt className="text-sm font-medium text-gray-300">
                              Buyer email
                            </dt>
                            <dd className="text-sm text-white sm:col-span-2">
                              {basicOffer.buyerInfo.user.email}
                            </dd>
                          </div>
                        </>
                      )}
                    </>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <dt className="text-sm font-medium text-gray-300">
                      Created by
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      Agent: {session.data.user.firstName}{" "}
                      {session.data.user.lastName}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <dt className="text-sm font-medium text-gray-300">
                      Your Contact Information
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      {session.data.user.email}, {session.data.user.phoneNumber}
                    </dd>
                  </div>

                  {basicOffer.address ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Address
                      </dt>
                      <dd className="text-sm text-white sm:col-span-2">
                        {basicOffer.address.street},{" "}
                        {basicOffer.address.city.name},{" "}
                        {basicOffer.address.state.name},{" "}
                        {basicOffer.address.zip}
                      </dd>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <dt className="text-sm font-medium text-gray-300">
                          Buyer destination area
                        </dt>
                        <dd className="text-sm text-white sm:col-span-2">
                          {basicOffer.buyerInfo.destinationCityAsWrittenByUser},{" "}
                          {basicOffer.buyerInfo.destinationState.name}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <dt className="text-sm font-medium text-gray-300">
                          Buyer budget
                        </dt>
                        <dd className="text-sm text-white sm:col-span-2">
                          {basicOffer.buyerInfo.budget}
                        </dd>
                      </div>
                    </>
                  )}

                  {basicOffer.commissionOfferFlatFee ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Commission Flat Fee
                      </dt>
                      <dd className="text-sm text-white sm:col-span-2">
                        ${basicOffer.commissionOfferFlatFee} flat fee
                      </dd>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <dt className="text-sm font-medium text-gray-300">
                        Commission Percentage
                      </dt>
                      <dd className="text-sm text-white sm:col-span-2">
                        {basicOffer.commissionOfferPercentage}%
                      </dd>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <dt className="text-sm font-medium text-gray-300">
                      Agent Message
                    </dt>
                    <dd className="text-sm text-white sm:col-span-2">
                      {basicOffer.message}
                    </dd>
                  </div>
                </div>
              </div>
            </div>

            {/* New Offer Form */}
            {basicOffer.status !== BASIC_OFFER_STATUSES.ACCEPTED && (
              <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Make a New Offer
                  </h2>
                  <p className="text-gray-300 mb-6">
                    Be sure to double check all information before sending your
                    offer. We have a review process in place to ensure that all
                    offers are legitimate and not changed after being submitted.
                  </p>

                  <form onSubmit={sendOffer} className="space-y-6">
                    {basicOffer.address ? (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <label
                            htmlFor="message"
                            className="text-sm font-medium text-gray-300 sm:pt-2"
                          >
                            Message to Seller
                          </label>
                          <div className="sm:col-span-2">
                            <textarea
                              id="message"
                              name="message"
                              rows={3}
                              className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <label
                            htmlFor="listingAgreementDocumentLink"
                            className="text-sm font-medium text-gray-300 sm:pt-2"
                          >
                            Listing Agreement Document Link
                          </label>
                          <div className="sm:col-span-2">
                            <input
                              id="listingAgreementDocumentLink"
                              name="listingAgreementDocumentLink"
                              type="text"
                              className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                            />
                            <p className="mt-2 text-sm text-gray-400">
                              Having a link ready for them to view the seller
                              agreement will increase the chances of them
                              accepting your offer quickly.
                            </p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <label
                            htmlFor="message"
                            className="text-sm font-medium text-gray-300 sm:pt-2"
                          >
                            Message to Buyer
                          </label>
                          <div className="sm:col-span-2">
                            <textarea
                              id="message"
                              name="message"
                              rows={3}
                              className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <label
                            htmlFor="buyerAgreementDocumentLink"
                            className="text-sm font-medium text-gray-300 sm:pt-2"
                          >
                            Buyer Agreement Document Link
                          </label>
                          <div className="sm:col-span-2">
                            <input
                              id="buyerAgreementDocumentLink"
                              name="buyerAgreementDocumentLink"
                              type="text"
                              className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                            />
                            <p className="mt-2 text-sm text-gray-400">
                              Having a link ready for them to view the
                              buyer&apos;s agreement will increase the chances
                              of them accepting your offer quickly.
                            </p>
                          </div>
                        </div>
                      </>
                    )}

                    {basicOffer.buyerInfo && (
                      <div className="border-t border-gray-700 pt-6">
                        <p className="text-lg font-semibold text-white mb-4">
                          Commission offer can be a percentage of the purchase
                          price or a flat fee.
                        </p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label
                        htmlFor="commissionOfferPercentage"
                        className="text-sm font-medium text-gray-300 sm:pt-2"
                      >
                        Commission Percentage
                      </label>
                      <div className="sm:col-span-2">
                        <input
                          id="commissionOfferPercentage"
                          name="commissionOfferPercentage"
                          step=".01"
                          type="number"
                          className="block w-full sm:w-1/2 rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                        />
                        <p className="mt-2 text-sm text-gray-400">
                          This should match the commission percentage in your
                          buyer&apos;s agreement.
                        </p>
                      </div>
                    </div>

                    {basicOffer.buyerInfo && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <label
                          htmlFor="commissionOfferFlatFee"
                          className="text-sm font-medium text-gray-300 sm:pt-2"
                        >
                          Commission Flat Fee
                        </label>
                        <div className="sm:col-span-2">
                          <input
                            id="commissionOfferFlatFee"
                            name="commissionOfferFlatFee"
                            type="number"
                            step=".01"
                            className="block w-full sm:w-1/2 rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                          />
                          <p className="mt-2 text-sm text-gray-400">
                            Offer a flat fee instead.
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end pt-4">
                      <button
                        type="submit"
                        className="rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
                      >
                        Send Offer
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}
