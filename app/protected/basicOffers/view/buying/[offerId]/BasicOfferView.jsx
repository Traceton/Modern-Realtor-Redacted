"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useEffect, useState } from "react";
import BackButton from "@/app/components/other/BackButton";
import ListingAgreementDocument from "@/app/components/basicOffers/ListingAgreementDocument";
import MarkOfferAsAccepted from "@/app/components/basicOffers/MarkOfferAsAccepted";
import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/20/solid";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function BasicOfferView({ session, offerId }) {
  const [basicOffer, setBasicOffer] = useState();
  const [agent, setAgent] = useState();
  const [buyer, setBuyer] = useState();

  useEffect(() => {
    const getBasicOfferAndBuyerAndAgent = async () => {
      const res = await fetch(
        // this should be using params to get the basic offer selected
        `/api/protected/basicOffers/${offerId}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const basicOfferAndBuyerInfoAndAgent = await res.json();
        setBasicOffer(basicOfferAndBuyerInfoAndAgent.basicOffer);
        setAgent(basicOfferAndBuyerInfoAndAgent.basicOffer.agent);
        setBuyer(basicOfferAndBuyerInfoAndAgent.basicOffer.buyerInfo.user);
      }
    };

    getBasicOfferAndBuyerAndAgent();
  }, [session, offerId]);

  if (!session || !basicOffer || !agent) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900 min-h-screen py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <BackButton />

        {/* Status Alerts */}
        {basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED &&
        basicOffer.buyerInfo.acceptedOffer == true ? (
          <div className="mb-8 overflow-hidden rounded-2xl bg-green-800/30 border border-green-500/50 shadow-xl backdrop-blur-sm">
            <div className="p-6">
              <div className="flex items-center gap-x-3">
                <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0" />
                <span className="text-lg font-medium text-green-400">
                  You accepted this offer!
                </span>
              </div>
            </div>
          </div>
        ) : null}

        {basicOffer.status != BASIC_OFFER_STATUSES.ACCEPTED &&
        basicOffer.buyerInfo.acceptedOffer == true ? (
          <div className="mb-8 overflow-hidden rounded-2xl bg-red-800/30 border border-red-500/50 shadow-xl backdrop-blur-sm">
            <div className="p-6">
              <div className="flex items-center gap-x-3">
                <ExclamationCircleIcon className="h-6 w-6 text-red-500 flex-shrink-0" />
                <span className="text-lg font-medium text-red-400">
                  You accepted a different offer already.
                </span>
              </div>
            </div>
          </div>
        ) : null}

        {/* Header Card */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
          <div className="p-6">
            <h3 className="text-3xl font-bold text-white">Offer Details</h3>
            <p className="mt-2 text-lg text-gray-300">
              Review the complete offer information below
            </p>
          </div>
        </div>

        {/* Buyer Info & Commission */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
          <div className="p-6">
            <div className="flex items-center gap-x-3 mb-6">
              <div className="rounded-lg bg-blue-500/20 p-2">
                <svg
                  className="h-5 w-5 text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">
                Buyer & Destination
              </h3>
            </div>

            <dl className="space-y-4">
              <div className="rounded-lg bg-gray-700/30 p-4">
                <dt className="text-xs font-medium text-gray-400 mb-1">
                  Buyer Name
                </dt>
                <dd className="text-base text-white font-medium">
                  {buyer.firstName} {buyer.lastName}
                </dd>
              </div>

              <div className="rounded-lg bg-gray-700/30 p-4">
                <dt className="text-xs font-medium text-gray-400 mb-1">
                  Destination Area
                </dt>
                <dd className="text-base text-white font-medium">
                  {basicOffer.buyerInfo.destinationCityAsWrittenByUser}
                </dd>
                <dd className="text-sm text-gray-300">
                  {basicOffer.buyerInfo.destinationState.name}
                </dd>
              </div>

              <div className="rounded-lg bg-gray-700/30 p-4">
                <dt className="text-xs font-medium text-gray-400 mb-1">
                  Commission{" "}
                  {basicOffer.commissionOfferFlatFee ? "Flat Fee" : "Rate"}
                </dt>
                {basicOffer.commissionOfferFlatFee ? (
                  <dd className="text-2xl text-white font-bold">
                    ${basicOffer.commissionOfferFlatFee}
                    <span className="text-sm text-gray-400 ml-2 font-normal">
                      flat fee
                    </span>
                  </dd>
                ) : (
                  <dd className="text-2xl text-white font-bold">
                    {basicOffer.commissionOfferPercentage}%
                  </dd>
                )}
              </div>
            </dl>
          </div>
        </div>

        {/* Agent Information */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
          <div className="p-6">
            <div className="flex items-center gap-x-3 mb-6">
              <div className="rounded-lg bg-green-500/20 p-2">
                <svg
                  className="h-5 w-5 text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">
                Agent Information
              </h3>
            </div>

            <div className="rounded-lg bg-gray-700/30 p-4">
              <dt className="text-xs font-medium text-gray-400 mb-2">
                Realtor
              </dt>
              <dd className="text-base text-white font-medium mb-3">
                {agent.firstName} {agent.lastName}
              </dd>

              <div className="border-t border-gray-600/50 pt-3 space-y-1">
                <dt className="text-xs font-medium text-gray-400">Contact</dt>
                <dd className="text-sm text-white">{agent.email}</dd>
                <dd className="text-sm text-gray-300">{agent.phoneNumber}</dd>
              </div>
            </div>
          </div>
        </div>

        {/* Agent Message */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
          <div className="p-6">
            <div className="flex items-center gap-x-3 mb-4">
              <div className="rounded-lg bg-purple-500/20 p-2">
                <svg
                  className="h-5 w-5 text-purple-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">
                Message from Agent
              </h3>
            </div>

            <div className="rounded-lg bg-gray-700/30 p-4">
              <p className="text-sm text-gray-200 leading-relaxed">
                {basicOffer.message}
              </p>
            </div>
          </div>
        </div>

        {/* Action Items */}
        {basicOffer.createdBy === "agent" &&
        basicOffer.buyerInfo.acceptedOffer != true ? (
          <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
            <div className="p-6 space-y-4">
              <ListingAgreementDocument
                documentType={"Link"}
                documentName={`Lets find you a home`}
                documentLink={basicOffer.buyerAgreementDocumentLink}
                text={"View Buyers Agreement Document"}
              />
              <MarkOfferAsAccepted
                basicOffer={basicOffer}
                agentId={agent.id}
                type={"buyer"}
                text={"Mark Offer as Accepted"}
              />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
