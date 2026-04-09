"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import LoadingPage from "@/app/components/auth/LoadingPage";
import JustLaunchedInfoComponentForAgents from "@/app/components/other/JustLaunchedInfoComponentForAgents";

export default function AgentHome() {
  const session = useSession({ required: true });
  const [response, setResponse] = useState();
  const [message, setMessage] = useState(null);

  // Helper function to check if current agent has an offer on this buyer
  const hasAgentOffer = (user) => {
    return user.buyerInfo.basicOffer.some(
      (offer) => offer.agentId === session.data.user.id
    );
  };

  // Helper function to check if buyer has any accepted offers
  const hasAcceptedOffer = (user) => {
    return user.buyerInfo.basicOffer.some(
      (offer) => offer.status === "Accepted"
    );
  };

  // Filter out buyers with accepted offers
  const availableBuyers =
    response?.users?.filter((user) => !hasAcceptedOffer(user)) || [];

  useEffect(() => {
    const getUsers = async () => {
      const res = await fetch(`/api/protected/users/buyers`, {
        method: "GET",
        headers: {
          "User-Agent": "*",
          Accept: "application/json; charset=UTF-8",
        },
      });
      console.log(res);
      if (res.ok) {
        const usersArray = await res.json();
        setResponse(usersArray);
        if (
          usersArray.numberOfLocalAgents < 3 ||
          usersArray.users?.length <= 1
        ) {
          setMessage(<JustLaunchedInfoComponentForAgents />);
        }
      }
    };

    getUsers();
  }, [session]);

  if (!session || !response?.users) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900 py-10 min-h-screen">
      <h1 className="text-center text-2xl font-bold tracking-tight text-white sm:text-4xl">
        Buyers searching in your area.
      </h1>
      <div className="my-6 mx-6 sm:mb-8 sm:flex sm:justify-center">
        <div className="relative rounded-full px-3 py-1 text-xs sm:text-sm leading-6 text-gray-400 ring-1 ring-white/10 hover:ring-white/20">
          <p className="text-center text-sm leading-8 text-gray-300">
            Make sure all of your info is up to date.{" "}
            <Link
              href="/protected/myAccount"
              className="font-semibold text-white"
            >
              <span className="absolute inset-0" aria-hidden="true" />
              Get Started <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </div>
      </div>
      {message}

      <div className="mx-4 sm:m-8 overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
        {/* Mobile Card View */}
        <div className="block sm:hidden">
          <div className="p-4 space-y-4">
            {availableBuyers.map((user) => {
              const agentHasOffer = hasAgentOffer(user);
              return (
                <div
                  key={user.id}
                  className={
                    agentHasOffer
                      ? "bg-green-500/10 border-l-4 border-green-500 rounded-lg p-4"
                      : "bg-gray-700/30 rounded-lg p-4"
                  }
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-sm font-medium text-white">
                        {user.firstName} {user.lastName}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">
                        {user.buyerInfo.destinationCityAsWrittenByUser},{" "}
                        {user.buyerInfo.destinationState.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-x-2">
                      {agentHasOffer ? (
                        <>
                          <div className="h-2 w-2 bg-green-400 rounded-full"></div>
                          <span className="text-xs font-medium text-green-400">
                            Offer Submitted
                          </span>
                        </>
                      ) : (
                        <>
                          <div className="h-2 w-2 bg-gray-500 rounded-full"></div>
                          <span className="text-xs text-gray-400">
                            No Offer
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-gray-400">Budget:</span>
                      <p className="text-gray-300">
                        {user.buyerInfo.budget?.toLocaleString() ||
                          "Not specified"}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-400">Timeline:</span>
                      <p className="text-gray-300">{user.buyerInfo.timeline}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-600">
                    <Link
                      href={`/protected/agent/buyers/buyerInfo/${user.buyerInfo.id}`}
                      className={
                        agentHasOffer
                          ? "text-green-400 hover:text-green-300 font-medium text-sm"
                          : "text-blue-400 hover:text-blue-300 text-sm"
                      }
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden sm:block">
          <table className="w-full whitespace-nowrap text-left">
            <colgroup>
              <col className="w-full sm:w-2/12" />
              <col className="lg:w-2/12" />
              <col className="lg:w-2/12" />
              <col className="lg:w-1/12" />
              <col className="lg:w-1/12" />
              <col className="lg:w-1/12" />
            </colgroup>
            <thead className="border-b border-gray-600 text-sm leading-6 text-white">
              <tr>
                <th
                  scope="col"
                  className="py-4 px-4 font-semibold sm:pl-6 lg:pl-8"
                >
                  Buyer
                </th>
                <th
                  scope="col"
                  className="hidden px-4 pr-8 py-4 font-semibold md:table-cell"
                >
                  Estimated Budget
                </th>
                <th
                  scope="col"
                  className="hidden py-4 px-4 font-semibold lg:table-cell"
                >
                  Destination
                </th>
                <th
                  scope="col"
                  className="hidden px-4 pr-8 py-4 font-semibold lg:table-cell"
                >
                  Timeline
                </th>
                <th scope="col" className="px-4 pr-8 py-4 font-semibold">
                  Your Offer Status
                </th>
                <th scope="col" className="px-4 pr-8 py-4 font-semibold">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-600">
              {availableBuyers.map((user) => {
                const agentHasOffer = hasAgentOffer(user);
                return (
                  <tr
                    key={user.id}
                    className={
                      agentHasOffer
                        ? "bg-green-500/10 border-l-4 border-green-500"
                        : "hover:bg-gray-700/30 transition-colors duration-200"
                    }
                  >
                    <td className="py-4 px-4 sm:pl-6 lg:pl-8">
                      <div className="flex flex-col">
                        <div className="text-sm font-medium leading-6 text-white">
                          {user.firstName} {user.lastName}
                        </div>
                        {/* Show destination on smaller screens */}
                        <div className="text-xs text-gray-400 mt-1 lg:hidden">
                          {user.buyerInfo.destinationCityAsWrittenByUser},{" "}
                          {user.buyerInfo.destinationState.name}
                        </div>
                      </div>
                    </td>
                    <td className="hidden py-4 px-4 md:table-cell sm:pr-8">
                      <div className="flex gap-x-3">
                        <div className="font-mono text-sm leading-6 text-gray-400">
                          {user.buyerInfo.budget?.toLocaleString() ||
                            "Not specified"}
                        </div>
                      </div>
                    </td>
                    <td className="hidden py-4 px-4 lg:table-cell sm:pr-8">
                      <div className="flex gap-x-3">
                        <div className="font-mono text-sm leading-6 text-gray-400">
                          {user.buyerInfo.destinationCityAsWrittenByUser},{" "}
                          {user.buyerInfo.destinationState.name}
                        </div>
                      </div>
                    </td>
                    <td className="hidden py-4 px-4 lg:table-cell sm:pr-8">
                      <div className="flex gap-x-3">
                        <div className="font-mono text-sm leading-6 text-gray-400">
                          {user.buyerInfo.timeline}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:pr-8">
                      <div className="flex gap-x-3">
                        {agentHasOffer ? (
                          <div className="flex items-center gap-x-2">
                            <div className="h-2 w-2 bg-green-400 rounded-full"></div>
                            <span className="text-sm font-medium text-green-400">
                              Offer Submitted
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-x-2">
                            <div className="h-2 w-2 bg-gray-500 rounded-full"></div>
                            <span className="text-sm text-gray-400">
                              No Offer
                            </span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="relative whitespace-nowrap py-4 px-4 text-sm font-medium sm:pr-6">
                      <Link
                        href={`/protected/agent/buyers/buyerInfo/${user.buyerInfo.id}`}
                        className={
                          agentHasOffer
                            ? "text-green-400 hover:text-green-300 font-medium"
                            : "text-blue-400 hover:text-blue-300"
                        }
                      >
                        View Details
                        <span className="sr-only">
                          , {user.firstName} {user.lastName}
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
    </div>
  );
}
