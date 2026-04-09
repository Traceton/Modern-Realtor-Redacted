"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useAppContext } from "@/app/components/context/AppWrapper";
import JustLaunchedInfoComponentForAgents from "@/app/components/other/JustLaunchedInfoComponentForAgents";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { InformationCircleIcon, CheckIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

export default function AgentSellersDashboard() {
  const session = useSession({ required: true });
  const router = useRouter();
  const [response, setResponse] = useState();
  const [agentInfo, setAgentInfo] = useState(null);
  const [numberOfLocalAgents, setNumberOfLocalAgents] = useState(null);
  const [message, setMessage] = useState(null);
  const [showFirstTimeModal, setShowFirstTimeModal] = useState(false);

  // Helper function to check if current agent has an offer on this address
  const hasAgentOffer = (address) => {
    return address.basicOffer.some(
      (offer) => offer.agentId === session.data.user.id
    );
  };

  // Helper function to check if address has any accepted offers
  const hasAcceptedOffer = (address) => {
    return address.basicOffer.some((offer) => offer.status === "Accepted");
  };

  // Filter out addresses with accepted offers
  const availableAddresses =
    response?.addresses?.filter((address) => !hasAcceptedOffer(address)) || [];

  useEffect(() => {
    const getAgentInfo = async () => {
      const res = await fetch(
        `/api/protected/agentInfo/agentInfoByAgentId/${session.data.user.id}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const usersArray = await res.json();
        setAgentInfo(usersArray.agentInfo);
      }
    };

    const getAddresses = async () => {
      if (!agentInfo?.serviceCityId) {
        return;
      }
      const res = await fetch(
        `/api/protected/addresses/addressesByCity/${agentInfo.serviceCityId}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const usersArray = await res.json();
        setResponse(usersArray);
        if (usersArray.addresses.length <= 1) {
          setMessage(<JustLaunchedInfoComponentForAgents />);
        }
      }
    };

    const getNumberOfLocalAgents = async () => {
      if (!agentInfo?.serviceCityId) {
        return;
      }
      const res = await fetch(
        `/api/protected/agentInfo/numberOfLocalAgents/${agentInfo.serviceCityId}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const agentInfoCountResponse = await res.json();
        setNumberOfLocalAgents(agentInfoCountResponse.numberOfLocalAgents);
        if (agentInfoCountResponse.numberOfLocalAgents < 3) {
          setMessage(<JustLaunchedInfoComponentForAgents />);
        }
      }
    };

    getAgentInfo();
    getAddresses();
    getNumberOfLocalAgents();

    // Check if this is an agent's first time visiting the dashboard
    if (session.data && session.data.user.roleId === 3) {
      const hasSeenWelcomeModal = localStorage.getItem(
        `agent_welcome_modal_${session.data.user.id}`
      );
      console.log("Checking first time modal for agent:", session.data.user.id);
      console.log("Has seen modal:", hasSeenWelcomeModal);

      if (!hasSeenWelcomeModal) {
        console.log("Setting showFirstTimeModal to true");
        setShowFirstTimeModal(true);
      }
    }
  }, [session, agentInfo?.serviceCityId]);

  const handleCloseModal = () => {
    if (session.data && session.data.user.id) {
      localStorage.setItem(
        `agent_welcome_modal_${session.data.user.id}`,
        "seen"
      );
    }
    setShowFirstTimeModal(false);
    router.push("/protected/myAccount");
  };

  if (!session || !response || !agentInfo || !numberOfLocalAgents) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900 py-10 min-h-screen">
      <h1 className="text-center text-2xl font-bold tracking-tight text-white sm:text-4xl">
        Local sellers.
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
            {availableAddresses.map((address) => {
              const agentHasOffer = hasAgentOffer(address);
              return (
                <div
                  key={address.id}
                  className={
                    agentHasOffer
                      ? "bg-green-500/10 border-l-4 border-green-500 rounded-lg p-4"
                      : "bg-gray-700/30 rounded-lg p-4"
                  }
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-sm font-medium text-white">
                        {address.street}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">
                        {address.user.firstName} {address.user.lastName}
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

                  <div className="mb-3">
                    <span className="text-gray-400 text-xs">Timeline:</span>
                    <p className="text-gray-300 text-sm">{address.timeline}</p>
                  </div>

                  <div className="pt-3 border-t border-gray-600">
                    <Link
                      href={`/protected/addressDetails/${address.id}`}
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
              <col className="w-full sm:w-4/12" />
              <col className="lg:w-4/12" />
              <col className="lg:w-2/12" />
              <col className="lg:w-1/12" />
              <col className="lg:w-1/12" />
            </colgroup>
            <thead className="border-b border-gray-600 text-sm leading-6 text-white">
              <tr>
                <th
                  scope="col"
                  className="hidden md:table-cell py-4 px-4 font-semibold sm:pl-6 lg:pl-8"
                >
                  Homeowner
                </th>
                <th
                  scope="col"
                  className="py-4 px-4 font-semibold sm:pl-6 lg:pl-8"
                >
                  Address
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
              {availableAddresses.map((address) => {
                const agentHasOffer = hasAgentOffer(address);
                return (
                  <tr
                    key={address.id}
                    className={
                      agentHasOffer
                        ? "bg-green-500/10 border-l-4 border-green-500"
                        : "hover:bg-gray-700/30 transition-colors duration-200"
                    }
                  >
                    <td className="hidden md:table-cell py-4 px-4 sm:pl-6 lg:pl-8">
                      <div className="flex items-center gap-x-4">
                        <div className="truncate text-sm font-medium leading-6 text-white">
                          {address.user.firstName} {address.user.lastName}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 table-cell sm:pr-8">
                      <div className="flex flex-col">
                        <div className="font-mono text-sm leading-6 text-gray-300">
                          {address.street}
                        </div>
                        {/* Show homeowner on smaller screens */}
                        <div className="text-xs text-gray-400 mt-1 md:hidden">
                          {address.user.firstName} {address.user.lastName}
                        </div>
                      </div>
                    </td>
                    <td className="hidden py-4 px-4 lg:table-cell sm:pr-8">
                      <div className="flex gap-x-3">
                        <div className="font-mono text-sm leading-6 text-gray-400">
                          {address.timeline}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 table-cell sm:pr-8">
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
                        href={`/protected/addressDetails/${address.id}`}
                        className={
                          agentHasOffer
                            ? "text-green-400 hover:text-green-300 font-medium"
                            : "text-blue-400 hover:text-blue-300"
                        }
                      >
                        View Details →
                        <span className="sr-only">, {address.street}</span>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* First-time agent welcome modal */}
      <Dialog
        open={showFirstTimeModal}
        onClose={handleCloseModal}
        className="relative z-50"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-2xl bg-slate-800 border border-slate-700 px-4 pb-4 pt-5 text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
            >
              <div>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600">
                  <InformationCircleIcon
                    className="h-6 w-6 text-white"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3 text-center sm:mt-5">
                  <DialogTitle
                    as="h3"
                    className="text-base font-semibold leading-6 text-white"
                  >
                    Welcome to Modern Realtor!
                  </DialogTitle>
                  <div className="mt-2">
                    <p className="text-sm text-slate-300">
                      Before you start making offers, we recommend completing
                      your agent profile to help clients find and connect with
                      you.
                    </p>
                  </div>

                  <div className="mt-4 space-y-3 text-left">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 border border-blue-400/30">
                          <span className="text-xs font-medium text-blue-300">
                            1
                          </span>
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-slate-300">
                          <span className="font-medium text-white">
                            Update your agent information
                          </span>{" "}
                          - Add your license details, bio, and service areas
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 border border-blue-400/30">
                          <span className="text-xs font-medium text-blue-300">
                            2
                          </span>
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-slate-300">
                          <span className="font-medium text-white">
                            Preview your profile
                          </span>{" "}
                          - See how clients will view your public profile
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/20 border border-green-400/30">
                          <CheckIcon className="h-4 w-4 text-green-300" />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-slate-300">
                          <span className="font-medium text-white">
                            Start making offers
                          </span>{" "}
                          - Connect with buyers and sellers in your area
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-5 sm:mt-6">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="inline-flex w-full justify-center rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:from-blue-600 hover:to-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Update My Profile
                </button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
