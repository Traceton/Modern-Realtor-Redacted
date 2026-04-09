"use client";
import {
  CheckIcon,
  XMarkIcon,
  ComputerDesktopIcon,
  PhoneIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import React, { useEffect, useState } from "react";
import LoadingPage from "@/app/components/auth/LoadingPage";
import BasicOffersOnAgent from "./BasicOffersOnAgent";
import SocialLinksOnAgent from "./SocialLinksOnAgent";
import { useRouter } from "next/navigation";
import { StarIcon } from "@heroicons/react/20/solid";
import Image from "next/image";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Preview({ session, params }) {
  const [agent, setAgent] = useState();
  const [reviews, setReviews] = useState([]);
  const [reviewStats, setReviewStats] = useState({ average: 0, totalCount: 0 });
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      console.log(`params.userId: ${params.userId}`);
      const res = await fetch(
        `/api/protected/users/agentById/${params.userId}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const user = await res.json();
        setAgent(user.user);

        // Get reviews for preview
        const res2 = await fetch(
          `/api/protected/reviews/${user.user.agentInfo.id}`,
          {
            method: "GET",
            headers: {
              "User-Agent": "*",
              Accept: "application/json; charset=UTF-8",
            },
          }
        );
        if (res2.ok) {
          const data = await res2.json();
          setReviews(data.reviews);
          if (data.reviews.length > 0) {
            const ratings = data.reviews.map((review) => review.rating);
            const average =
              ratings.length > 0
                ? ratings.reduce((acc, curr) => acc + curr, 0) / ratings.length
                : 0;
            setReviewStats({
              average,
              totalCount: data.reviews.length,
            });
          } else {
            setReviewStats({
              average: 0,
              totalCount: 0,
            });
          }
        }
      }
    };

    getUser();
  }, [session, params]);

  if (!session || !agent) {
    return <LoadingPage />;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <svg
          className="absolute inset-0 h-full w-full stroke-gray-700 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="54f88622-e7f8-4f1d-aaf9-c2f5e46dd1f2"
              width={200}
              height={200}
              x="100%"
              y={-1}
              patternUnits="userSpaceOnUse"
            >
              <path d="M130 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            strokeWidth={0}
            fill="url(#54f88622-e7f8-4f1d-aaf9-c2f5e46dd1f2)"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-x-2 rounded-lg bg-gray-700/50 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-600/50 hover:text-white transition-all duration-200"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Leave Preview
          </button>
        </div>

        {/* Header Section */}
        <div className="mb-8">
          <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
            <div className="px-8 py-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                {/* Left: Profile Info */}
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {agent.tempProfilePicUrl ? (
                    <Image
                      width={96}
                      height={96}
                      src={agent.tempProfilePicUrl}
                      className="h-24 w-24 rounded-full object-cover ring-4 ring-gray-600"
                      alt={`${agent.firstName} ${agent.lastName}`}
                      unoptimized
                    />
                  ) : (
                    <div className="h-24 w-24 rounded-full bg-gray-700 ring-4 ring-gray-600 flex items-center justify-center">
                      <span className="text-3xl font-bold text-gray-400">
                        {agent.firstName?.[0]}{agent.lastName?.[0]}
                      </span>
                    </div>
                  )}
                  <div className="text-center sm:text-left">
                    <h1 className="text-3xl font-bold text-white">
                      {agent.firstName} {agent.lastName}
                    </h1>
                    {agent.agentInfo.brokerageName && (
                      <p className="mt-1 text-lg text-gray-300">
                        @ {agent.agentInfo.brokerageName}
                      </p>
                    )}
                    <p className="mt-1 text-sm text-gray-400">
                      {agent.agentInfo.serviceCity.name},{" "}
                      {agent.agentInfo.serviceCity.state.name}
                    </p>

                    {/* Reviews */}
                    <div className="mt-3 flex justify-center sm:justify-start items-center gap-2">
                      <div className="flex items-center">
                        {[0, 1, 2, 3, 4].map((rating) => (
                          <StarIcon
                            key={rating}
                            className={classNames(
                              reviewStats.average > rating
                                ? "text-yellow-400"
                                : "text-gray-600",
                              "h-4 w-4"
                            )}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-400">
                        {reviewStats.totalCount > 0
                          ? `${reviewStats.average.toFixed(1)} (${
                              reviewStats.totalCount
                            } reviews)`
                          : "No reviews yet"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Verification & Contact */}
                <div className="flex flex-col items-center lg:items-end gap-4">
                  {/* Verification Badge */}
                  {agent.agentInfo.licenseVerified ? (
                    <div className="flex items-center rounded-full bg-green-500/20 px-4 py-2 text-green-400">
                      <CheckIcon className="h-5 w-5 mr-2" />
                      <span className="text-sm font-medium">
                        Verified Realtor
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center rounded-full bg-red-500/20 px-4 py-2 text-red-400">
                      <XMarkIcon className="h-5 w-5 mr-2" />
                      <span className="text-sm font-medium">Unverified</span>
                    </div>
                  )}

                  {/* Contact Info */}
                  <div className="flex flex-col gap-2 text-sm text-gray-300">
                    <div className="flex items-center gap-2">
                      <PhoneIcon className="h-4 w-4 text-gray-400" />
                      {agent.phoneNumber}
                    </div>
                    <div className="flex items-center gap-2">
                      <ComputerDesktopIcon className="h-4 w-4 text-gray-400" />
                      {agent.email}
                    </div>
                  </div>

                  {/* Social Links */}
                  <SocialLinksOnAgent agentInfo={agent.agentInfo} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Bio Card */}
            {agent.agentInfo.bio && (
              <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    About
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {agent.agentInfo.bio}
                  </p>
                </div>
              </div>
            )}

            {/* Commission Card */}
            <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Default Commissions
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg border border-green-500/50">
                    <span className="text-gray-300 text-sm">Listing Agent</span>
                    <span className="text-green-400 font-semibold text-sm">
                      {agent.agentInfo.defaultSellerCommission}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg border border-green-500/50">
                    <span className="text-gray-300 text-sm">
                      Buyer&apos;s Agent
                    </span>
                    <span className="text-green-400 font-semibold text-sm">
                      {agent.agentInfo.defaultBuyerCommission}% or $
                      {agent.agentInfo.defaultBuyerCommissionFlatFee}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <BasicOffersOnAgent
              session={session}
              params={params}
              agentId={agent.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
