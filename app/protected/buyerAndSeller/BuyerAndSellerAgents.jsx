import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { CITIES } from "@/app/enums/cityEnum";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import JustLaunchedInfoComponent from "@/app/components/other/JustLaunchedInfoComponent";
import LoadingMessage from "@/app/components/auth/LoadingMessage";
import { StarIcon } from "@heroicons/react/20/solid";
import { UserIcon } from "@heroicons/react/24/solid";

// this needs to be split up into two different pages or two different tables on the same page.
//  one for agents in the selling area, and one for the buying area. or a single table for both in the same area
export default function BuyerAndSellerAgents() {
  const session = useSession({ required: true });
  const [response, setResponse] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userOffers, setUserOffers] = useState([]);
  const [agentsWithOffers, setAgentsWithOffers] = useState(new Set());

  useEffect(() => {
    const getAddresses = async () => {
      const res = await fetch(
        `/api/protected/addresses/addressBySeller/${session.data.user.id}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const address = await res.json();
        setAddresses(address.address);
      }
    };

    getAddresses();
  }, [session]);

  // Fetch user's basic offers to see which agents they have offers with
  useEffect(() => {
    const getUserOffers = async () => {
      try {
        const res = await fetch(
          `/api/protected/basicOffers/basicOfferByBuyerId/${session.data.user.id}`,
          {
            method: "GET",
            headers: {
              "User-Agent": "*",
              Accept: "application/json; charset=UTF-8",
            },
          }
        );
        if (res.ok) {
          const offersData = await res.json();
          setUserOffers(offersData.basicOffer || []);

          // Extract agent IDs from offers
          const agentIds = new Set(
            (offersData.basicOffer || [])
              .map((offer) => offer.agent?.id)
              .filter(Boolean)
          );
          setAgentsWithOffers(agentIds);
        }
      } catch (error) {
        console.error("Error fetching user offers:", error);
      }
    };

    if (session?.data?.user?.id) {
      getUserOffers();
    }
  }, [session]);

  useEffect(() => {
    if (addresses.length < 1) {
      return;
    }
    const getAgentInfo = async () => {
      let addressCityIdsArray = [];
      addresses.map(async (address) => {
        addressCityIdsArray.push(address.cityId);
      });

      let joinedArrayOfCityIds = addressCityIdsArray.join("/");

      const res = await fetch(
        // this needs to be dynamic and check for the city of the address and the city of the buyerInfo and make all the calls needed(or just one call)
        `/api/protected/agentInfo/agentInfoByCity/${joinedArrayOfCityIds}`,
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
        const agentInfoArray = await res.json();
        setResponse(agentInfoArray.agentInfos);
        setIsLoading(false);
        if (agentInfoArray.agentInfoCount < 3) {
          setMessage(<JustLaunchedInfoComponent />);
        }
      }
    };
    getAgentInfo();
  }, [addresses]);

  // Helper function to calculate review stats
  const calculateReviewStats = (reviews) => {
    if (!reviews || reviews.length === 0) {
      return { average: 0, totalCount: 0 };
    }

    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const average = totalRating / reviews.length;

    return {
      average: Math.round(average * 10) / 10, // Round to 1 decimal place
      totalCount: reviews.length,
    };
  };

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

  // Helper function to check if agent has offers
  const hasOffersWithAgent = (agentUserId) => {
    return agentsWithOffers.has(agentUserId);
  };

  if (!session || !response) {
    return <LoadingPage />;
  }

  // Helper for classNames
  function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
  }

  return (
    <div className="bg-gray-900 py-10 min-h-screen">
      <h1 className="text-center text-2xl font-bold tracking-tight text-white sm:text-4xl">
        Local Real Estate Agents
      </h1>

      <div className="my-6 mx-6 sm:mb-8 sm:flex sm:justify-center">
        <Popover className="relative">
          <PopoverButton className="relative rounded-full px-3 py-1 text-xs sm:text-sm leading-6 text-gray-400 ring-1 ring-white/10 hover:ring-white/20">
            <p className="text-center text-sm leading-8 text-gray-300">
              Get better offers by answering a few more questions.{" "}
              <span className="absolute inset-0" aria-hidden="true" />
              Get Started <span aria-hidden="true">&rarr;</span>
            </p>
          </PopoverButton>

          <PopoverPanel
            transition
            className="absolute left-1/2 z-10 mt-5 flex w-screen max-w-max -translate-x-1/2 px-4 transition data-[closed]:translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 data-[enter]:ease-out data-[leave]:ease-in"
          >
            <div className="w-screen max-w-sm flex-auto rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl p-4 text-sm leading-6">
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className="relative rounded-lg p-4 hover:bg-gray-700/50 transition-colors duration-200"
                >
                  <a
                    href={`/protected/seller/myAddress/${address.id}`}
                    className="font-semibold text-white text-center block"
                  >
                    {address.street}
                    <span className="absolute inset-0" />
                  </a>
                  <p className="mt-1 text-gray-400 text-center">
                    {address.city}
                  </p>
                </div>
              ))}
            </div>
          </PopoverPanel>
        </Popover>
      </div>

      {message}

      {/* Loading State */}
      {isLoading && (
        <div className="mx-4 mt-8 sm:mx-8">
          <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
            <div className="p-8 text-center">
              <LoadingMessage />
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      {!isLoading && response.length > 0 && (
        <div className="mx-4 mt-8 sm:m-8 overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
          {/* Mobile Card View */}
          <div className="block md:hidden">
            <div className="p-4 space-y-4">
              {response.map((agentInfo) => {
                const reviewStats = calculateReviewStats(agentInfo.Reviews);
                const hasOffers = hasOffersWithAgent(agentInfo.user.id);

                return (
                  <div
                    key={agentInfo.id}
                    className={classNames(
                      hasOffers
                        ? "bg-green-800/30 border-green-600/50"
                        : "bg-gray-700/30",
                      "rounded-lg p-4 hover:bg-gray-700/40 transition-colors duration-200"
                    )}
                  >
                    <div className="flex items-start gap-4 mb-3">
                      <Avatar
                        src={agentInfo.user.tempProfilePicUrl}
                        alt={`${agentInfo.user.firstName} ${agentInfo.user.lastName}`}
                        className="h-14 w-14 rounded-full object-cover ring-2 ring-gray-600"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-medium text-white">
                            {agentInfo.user.firstName} {agentInfo.user.lastName}
                          </h3>
                          {hasOffers && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-600/20 text-green-300 border border-green-600/30">
                              Active Offers
                            </span>
                          )}
                        </div>
                        {agentInfo.brokerageName && (
                          <p className="text-xs text-gray-400 mt-1">
                            {agentInfo.brokerageName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center mb-4">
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
                      <span className="ml-2 text-xs text-gray-400">
                        {reviewStats.totalCount > 0
                          ? `${reviewStats.average.toFixed(1)} (${
                              reviewStats.totalCount
                            } reviews)`
                          : "No reviews yet"}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-gray-600">
                      <Link
                        href={`/protected/agentProfile/${agentInfo.user.id}`}
                        className="text-blue-400 hover:text-blue-300 text-sm"
                      >
                        View Profile →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block">
            <table className="w-full whitespace-nowrap text-left">
              <colgroup>
                <col className="w-3/12" />
                <col className="w-3/12" />
                <col className="w-4/12" />
                <col className="w-2/12" />
              </colgroup>
              <thead className="border-b border-gray-600 text-sm leading-6 text-white">
                <tr>
                  <th
                    scope="col"
                    className="py-4 px-4 font-semibold sm:pl-6 lg:pl-8"
                  >
                    Real Estate Agent
                  </th>
                  <th scope="col" className="py-4 px-4 font-semibold">
                    Brokerage
                  </th>
                  <th scope="col" className="py-4 px-4 font-semibold">
                    Reviews
                  </th>
                  <th scope="col" className="py-4 px-4 font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-600">
                {response.map((agentInfo) => {
                  const reviewStats = calculateReviewStats(agentInfo.Reviews);
                  const hasOffers = hasOffersWithAgent(agentInfo.user.id);

                  return (
                    <tr
                      key={agentInfo.id}
                      className={classNames(
                        hasOffers
                          ? "bg-green-800/20 hover:bg-green-800/30 border-green-600/20"
                          : "hover:bg-gray-700/30",
                        "transition-colors duration-200"
                      )}
                    >
                      <td className="py-4 px-4 sm:pl-6 lg:pl-8">
                        <div className="flex items-center gap-x-4">
                          <Avatar
                            src={agentInfo.user.tempProfilePicUrl}
                            alt={`${agentInfo.user.firstName} ${agentInfo.user.lastName}`}
                            className="h-14 w-14 rounded-full object-cover ring-2 ring-gray-600"
                          />
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <div className="text-sm font-medium leading-6 text-white">
                                {agentInfo.user.firstName}{" "}
                                {agentInfo.user.lastName}
                              </div>
                              {hasOffers && (
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-600/20 text-green-300 border border-green-600/30">
                                  Active Offers
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-sm text-gray-300">
                          {agentInfo.brokerageName || "Not specified"}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center">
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
                          <div className="ml-2">
                            {reviewStats.totalCount > 0 ? (
                              <p className="text-sm text-gray-400">
                                {reviewStats.average.toFixed(1)} •{" "}
                                {reviewStats.totalCount} review
                                {reviewStats.totalCount !== 1 ? "s" : ""}
                              </p>
                            ) : (
                              <p className="text-sm text-gray-400">
                                No reviews yet
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 sm:pr-6">
                        <Link
                          href={`/protected/agentProfile/${agentInfo.user.id}`}
                          className="text-blue-400 hover:text-blue-300 font-medium"
                        >
                          View Profile →
                          <span className="sr-only">
                            , {agentInfo.user.firstName}{" "}
                            {agentInfo.user.lastName}
                          </span>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && response.length === 0 && (
        <div className="mx-4 mt-8 sm:mx-8">
          <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
            <div className="p-8 text-center">
              <p className="text-gray-400">No agents found in your area yet.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
