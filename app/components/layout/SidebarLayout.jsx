import React, { useEffect } from "react";
import { useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useSession } from "next-auth/react";
import SidebarAddresses from "./SidebarAddresses";
import SidebarProfile from "./SidebarProfile";
import SidebarDashboardLink from "./SidebarDashboardLink";
import NavigationLinks from "./NavigationLinks";
import { redirect } from "next/dist/server/api-utils";
import { useRouter } from "next/navigation";
import UpdatePaymentPage from "@/app/protected/agent/inactiveSubscription/UpdatePaymentPage";
import Image from "next/image";
import FinishAccountSetup from "@/app/protected/seller/unfinishedAccount/FinishAccountSetup";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function SidebarLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const session = useSession({ required: false });
  const router = useRouter();

  if (session.status === "loading" || !session) {
    return null;
  } else if (
    session.status === "authenticated" &&
    session.data.user.roleId == 3 &&
    session.data.user.stripeSubscriptionStatus !== "active" &&
    session.data.user.stripeSubscriptionStatus !== "trialing"
  ) {
    return <UpdatePaymentPage session={session} />;
  } else if (
    session.status === "authenticated" &&
    session.data.user.roleId == 4 &&
    session.data.user.finishedSellerOnboarding == false
  ) {
    return <FinishAccountSetup session={session} />;
  } else if (
    session.status === "authenticated" &&
    session.data.user.roleId == 5 &&
    session.data.user.finishedBuyerOnboarding == false
  ) {
    return <FinishAccountSetup session={session} />;
  } else if (
    session.status === "authenticated" &&
    session.data.user.roleId == 6 &&
    (session.data.user.finishedSellerOnboarding == false ||
      session.data.user.finishedBuyerOnboarding == false)
  ) {
    return <FinishAccountSetup session={session} />;
  } else if (session.status === "unauthenticated") {
    return <div className="">{children}</div>;
    // I think we can put the logic here to check if the users stripe is active
  } else if (session.status === "authenticated") {
    return (
      <>
        <div>
          <Dialog
            className="relative z-50 lg:hidden"
            open={sidebarOpen}
            onClose={setSidebarOpen}
          >
            <DialogBackdrop
              transition
              className="fixed inset-0 bg-gray-950/80 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
            />

            <div className="fixed inset-0 flex">
              <DialogPanel
                transition
                className="relative mr-16 flex w-full max-w-xs flex-1 transform transition duration-300 ease-in-out data-[closed]:-translate-x-full"
              >
                <TransitionChild>
                  <div className="absolute left-full top-0 flex w-16 justify-center pt-5 duration-300 ease-in-out data-[closed]:opacity-0">
                    <button
                      type="button"
                      className="-m-2.5 p-2.5"
                      onClick={() => setSidebarOpen(false)}
                    >
                      <span className="sr-only">Close sidebar</span>
                      <XMarkIcon
                        className="h-6 w-6 text-white"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </TransitionChild>
                <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-gray-950 px-6 pb-2 ring-1 ring-white/10">
                  <div className="flex h-16 shrink-0 items-center">
                    <div className="flex justify-center h-16 shrink-0 items-center  w-full">
                      {/* <h1 className=" text-center text-xl font-bold tracking-normal  text-white">
                        Modern Realtor, Inc.
                      </h1> */}
                      <Image
                        src={`/logos/full_logo_transparent.png`}
                        alt={"uh oh"}
                        width="220"
                        height="64"
                      />
                    </div>
                  </div>
                  <nav className="flex flex-1 flex-col">
                    <ul role="list" className="flex flex-1 flex-col gap-y-7">
                      <li>
                        <ul role="list" className="-mx-2 space-y-1">
                          <SidebarDashboardLink isMobile={true} />
                          <NavigationLinks isMobile={true} session={session} />
                        </ul>
                      </li>
                      <SidebarAddresses isMobile={true} />
                    </ul>
                  </nav>
                </div>
              </DialogPanel>
            </div>
          </Dialog>

          {/* Static sidebar for desktop */}
          <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
            {/* Sidebar component, swap this element with another sidebar if you like */}
            <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-gray-950 px-6">
              <div className="flex justify-center h-16 shrink-0 items-center  w-full">
                {/* <h1 className=" text-center text-xl font-bold tracking-normal  text-white">
                  Modern Realtor, Inc.
                </h1> */}
                <Image
                  src={`/logos/full_logo_transparent.png`}
                  alt={"uh oh"}
                  width="250"
                  height="64"
                />
              </div>
              <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                  <li>
                    <ul role="list" className="-mx-2 space-y-1">
                      <SidebarDashboardLink isMobile={false} />

                      <NavigationLinks isMobile={false} session={session} />
                    </ul>
                  </li>
                  <SidebarAddresses isMobile={false} />
                  <SidebarProfile isMobile={false} session={session} />
                </ul>
              </nav>
            </div>
          </div>

          <div className="sticky top-0 z-40 flex items-center gap-x-6 bg-gray-950 px-4 py-4 shadow-sm sm:px-6 lg:hidden">
            <button
              type="button"
              className="-m-2.5 p-2.5 text-gray-400 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="sr-only">Open sidebar</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
            <div className="flex-1 text-sm font-semibold leading-6 text-white">
              Dashboard
            </div>
            <SidebarProfile isMobile={true} session={session} />
          </div>

          <main className=" lg:pl-72">
            <div className="">{children}</div>
          </main>
        </div>
      </>
    );
  }
}
