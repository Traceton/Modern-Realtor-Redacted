import Link from "next/link";
import React, { useEffect, useState } from "react";
import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";
import OfferActionButton from "../../../components/basicOffers/OfferActionButton";
import LoadingPage from "../../../components/auth/LoadingPage";
import RequestBasicOffer from "@/app/protected/seller/requestOffer/[agentId]/RequestBasicOffer";
import {
  CheckCircleIcon,
  PlusIcon,
  ArrowDownIcon,
} from "@heroicons/react/20/solid";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function BasicOffersOnAgent({
  alreadyReviewed,
  setAlreadyReviewed,
  session,
  params,
  agentId,
  agentInfoId,
}) {
  const [basicOffers, setBasicOffers] = useState([]);
  const [requestOffer, setRequestOffer] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState({});
  const [reviewData, setReviewData] = useState({
    rating: 5,
    title: "",
    content: "",
  });

  useEffect(() => {
    const getBasicOffersForAddresses = async () => {
      const res = await fetch(
        // this needs to search for buyer offers also
        `/api/protected/basicOffers/basicOfferByAgentAndUser/${agentId}/${session.user.id}`,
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

        let acceptedOffer = null;
        basicOffersResponse.basicOffer.map((offer) => {
          if (offer.status === BASIC_OFFER_STATUSES.ACCEPTED) {
            // doesnt work with same agent for buyerInfo and address or multiple addresses
            // acceptedOffer = offer;
          }
        });

        let offersToShow = acceptedOffer
          ? [acceptedOffer]
          : basicOffersResponse.basicOffer;

        // Sort offers chronologically (oldest first)
        offersToShow.sort(
          (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
        );

        setBasicOffers(offersToShow);
      }
    };

    getBasicOffersForAddresses();
  }, [session, agentId]);

  const handleReviewFormToggle = (offerId) => {
    setShowReviewForm((prev) => ({
      ...prev,
      [offerId]: !prev[offerId],
    }));
  };

  const handleReviewSubmit = async (e, offerId) => {
    e.preventDefault();

    try {
      const response = await fetch(`/api/protected/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...reviewData,
          reviewerId: session.user.id,
          agentInfoId: agentInfoId,
        }),
      });

      if (response.ok) {
        alert("Review submitted successfully!");
        setAlreadyReviewed(true);
        setShowReviewForm((prev) => ({ ...prev, [offerId]: false }));
        setReviewData({ rating: 5, title: "", content: "" });
      } else {
        alert("Error submitting review. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Error submitting review. Please try again.");
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (requestOffer === true) {
    return (
      <RequestBasicOffer
        agentId={agentId}
        session={session}
        setRequestOffer={setRequestOffer}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Existing Offers Section */}
      {basicOffers.length > 0 && (
        <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Your Offers</h2>
              <div className="flex items-center text-sm text-gray-400">
                <span>Oldest to Newest</span>
                <ArrowDownIcon className="h-4 w-4 ml-1" />
              </div>
            </div>
            <div className="space-y-6">
              {basicOffers.map((basicOffer, index) => (
                <div key={basicOffer.id} className="group">
                  <Link
                    href={
                      basicOffer.address
                        ? `/protected/basicOffers/view/selling/${basicOffer.id}`
                        : `/protected/basicOffers/view/buying/${basicOffer.id}`
                    }
                  >
                    <div
                      className={classNames(
                        basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED
                          ? "border-green-500/50 bg-green-500/10"
                          : "border-gray-600/50 bg-gray-700/30",
                        "relative overflow-hidden rounded-xl border p-6 transition-all duration-200 hover:border-gray-500/50 hover:bg-gray-700/40"
                      )}
                    >
                      {/* Status Badge */}
                      <div className="absolute top-4 right-4">
                        {basicOffer.status ===
                          BASIC_OFFER_STATUSES.ACCEPTED && (
                          <div className="flex items-center rounded-full bg-green-500/20 px-3 py-1 text-green-400">
                            <CheckCircleIcon className="h-4 w-4 mr-1" />
                            <span className="text-xs font-medium">
                              Accepted
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Offer Content */}
                      <div className="pr-20">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            {basicOffer.address ? (
                              <h3 className="text-lg font-semibold text-white mb-1">
                                {basicOffer.address.street}
                              </h3>
                            ) : (
                              <h3 className="text-lg font-semibold text-white mb-1">
                                {basicOffer.buyerInfo.destinationCity.name}{" "}
                                Buyer&apos;s Agent
                              </h3>
                            )}
                            <div className="flex items-center gap-3 text-sm text-gray-400">
                              <span>
                                Created by:{" "}
                                {basicOffer.createdBy === "seller" ||
                                basicOffer.createdBy === "buyer"
                                  ? "You"
                                  : "Agent"}
                              </span>
                              <span>•</span>
                              <span>{formatDate(basicOffer.createdAt)}</span>
                            </div>
                          </div>
                        </div>

                        {/* Commission Details */}
                        <div className="mb-4">
                          <div className="inline-flex items-center rounded-lg bg-gray-600/50 px-3 py-1">
                            <span className="text-sm font-medium text-gray-300">
                              {basicOffer.commissionOfferFlatFee ? (
                                <>
                                  <span className="text-green-400">
                                    ${basicOffer.commissionOfferFlatFee}
                                  </span>{" "}
                                  Flat Fee
                                </>
                              ) : (
                                <>
                                  <span className="text-green-400">
                                    {basicOffer.commissionOfferPercentage}%
                                  </span>{" "}
                                  Commission
                                </>
                              )}
                            </span>
                          </div>
                        </div>

                        {/* Message */}
                        {basicOffer.message && (
                          <div className="rounded-lg bg-gray-600/30 p-3 border border-gray-600/50">
                            <p className="text-sm text-gray-300">
                              {basicOffer.message}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>

                  {/* Review Button & Form */}
                  {basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED &&
                    !alreadyReviewed && (
                      <div className="mt-4">
                        <button
                          onClick={() => handleReviewFormToggle(basicOffer.id)}
                          className="inline-flex items-center gap-x-2 rounded-lg bg-blue-600/20 px-4 py-2 text-sm font-medium text-blue-400 hover:bg-blue-600/30 hover:text-blue-300 transition-all duration-200 border border-blue-500/30"
                        >
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.563.563 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                            />
                          </svg>
                          {showReviewForm[basicOffer.id]
                            ? "Cancel Review"
                            : "Add a review"}
                        </button>

                        {/* Review Form */}
                        {showReviewForm[basicOffer.id] && (
                          <div className="mt-4 overflow-hidden rounded-xl bg-gray-800/70 backdrop-blur-sm border border-gray-600/50 shadow-xl">
                            <form
                              onSubmit={(e) =>
                                handleReviewSubmit(e, basicOffer.id)
                              }
                              className="p-6"
                            >
                              <h4 className="text-xl font-semibold text-white mb-6">
                                Write a Review
                              </h4>

                              <div className="space-y-5">
                                {/* Rating */}
                                <div>
                                  <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Rating
                                  </label>
                                  <select
                                    value={reviewData.rating}
                                    onChange={(e) =>
                                      setReviewData((prev) => ({
                                        ...prev,
                                        rating: parseInt(e.target.value),
                                      }))
                                    }
                                    className="block w-40 rounded-lg border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm backdrop-blur-sm"
                                  >
                                    <option value={5}>
                                      ⭐⭐⭐⭐⭐ 5 Stars
                                    </option>
                                    <option value={4}>⭐⭐⭐⭐ 4 Stars</option>
                                    <option value={3}>⭐⭐⭐ 3 Stars</option>
                                    <option value={2}>⭐⭐ 2 Stars</option>
                                    <option value={1}>⭐ 1 Star</option>
                                  </select>
                                </div>

                                {/* Title */}
                                <div>
                                  <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Review Title
                                  </label>
                                  <input
                                    type="text"
                                    value={reviewData.title}
                                    onChange={(e) =>
                                      setReviewData((prev) => ({
                                        ...prev,
                                        title: e.target.value,
                                      }))
                                    }
                                    placeholder="Brief summary of your experience"
                                    className="block w-full rounded-lg border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm placeholder-gray-400 backdrop-blur-sm"
                                    required
                                  />
                                </div>

                                {/* Content */}
                                <div>
                                  <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Your Review
                                  </label>
                                  <textarea
                                    value={reviewData.content}
                                    onChange={(e) =>
                                      setReviewData((prev) => ({
                                        ...prev,
                                        content: e.target.value,
                                      }))
                                    }
                                    rows={4}
                                    placeholder="Tell others about your experience with this agent..."
                                    className="block w-full rounded-lg border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm placeholder-gray-400 backdrop-blur-sm"
                                    required
                                  />
                                </div>

                                {/* Submit Buttons */}
                                <div className="flex justify-end gap-3 pt-4 border-t border-gray-600/50">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleReviewFormToggle(basicOffer.id)
                                    }
                                    className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200"
                                  >
                                    Cancel
                                  </button>
                                  <button
                                    type="submit"
                                    className="px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 shadow-lg"
                                  >
                                    Submit Review
                                  </button>
                                </div>
                              </div>
                            </form>
                          </div>
                        )}
                      </div>
                    )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Create New Offer Card */}
      <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
        <button
          onClick={() => setRequestOffer(true)}
          className="w-full p-8 text-center hover:bg-gray-700/50 transition-all duration-200 group"
        >
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="rounded-full bg-gray-700/50 p-4 group-hover:bg-gray-600/50 transition-colors duration-200">
              <PlusIcon className="h-8 w-8 text-gray-400 group-hover:text-gray-300" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white group-hover:text-gray-100">
                Create New Offer
              </h3>
              <p className="mt-1 text-sm text-gray-400 group-hover:text-gray-300">
                Start a new offer negotiation with this agent
              </p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
