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
  const [address, setAddress] = useState();
  const [seller, setSeller] = useState();

  useEffect(() => {
    const getAddressAndBasicOffer = async () => {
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
        const basicOfferAndAddressAndAgent = await res.json();

        setBasicOffer(basicOfferAndAddressAndAgent.basicOffer);
        setAgent(basicOfferAndAddressAndAgent.basicOffer.agent);
        setAddress(basicOfferAndAddressAndAgent.basicOffer.address);
        setSeller(basicOfferAndAddressAndAgent.basicOffer.address.user);
      }
    };

    getAddressAndBasicOffer();
  }, [session, offerId]);

  if (!session || !basicOffer || !agent || !address || !seller) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900 min-h-screen py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <BackButton />

        {/* Status Alerts */}
        {basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED &&
        address.acceptedOffer == true ? (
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
        address.acceptedOffer == true ? (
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

        {/* Property & Commission Info */}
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
                    d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">
                Property & Commission
              </h3>
            </div>

            <dl className="space-y-4">
              <div className="rounded-lg bg-gray-700/30 p-4">
                <dt className="text-xs font-medium text-gray-400 mb-1">
                  Property Address
                </dt>
                <dd className="text-base text-white font-medium">
                  {address.street}
                </dd>
                <dd className="text-sm text-gray-300">
                  {address.city.name}, {address.state.name} {address.zip}
                </dd>
              </div>

              <div className="rounded-lg bg-gray-700/30 p-4">
                <dt className="text-xs font-medium text-gray-400 mb-1">
                  Commission Rate
                </dt>
                <dd className="text-2xl text-white font-bold">
                  {basicOffer.commissionOfferPercentage}%
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* People Involved */}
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
                    d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">
                Contact Information
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg bg-gray-700/30 p-4">
                <dt className="text-xs font-medium text-gray-400 mb-2">
                  Homeowner
                </dt>
                <dd className="text-base text-white font-medium">
                  {seller.firstName} {seller.lastName}
                </dd>
              </div>

              <div className="rounded-lg bg-gray-700/30 p-4">
                <dt className="text-xs font-medium text-gray-400 mb-2">
                  Agent Contact
                </dt>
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
        {basicOffer.createdBy === "agent" && address.acceptedOffer != true ? (
          <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
            <div className="p-6 space-y-4">
              <ListingAgreementDocument
                documentType={"Link"}
                documentName={`Let's sell your home!`}
                documentLink={basicOffer.listingAgreementDocumentLink}
                text={"View Listing Agreement Document"}
              />
              <MarkOfferAsAccepted
                basicOffer={basicOffer}
                agentId={agent.id}
                type={"seller"}
                text={"Mark Offer as Accepted"}
              />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
